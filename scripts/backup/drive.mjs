// The few things the backup does in Google Drive. Its key only reaches files it made
// itself, never anything else in the account.
//
// The backup job's log is public. So an error says what went wrong in Google's own words,
// and never holds a key or an address.
import { createHash } from "node:crypto";
import { setTimeout as sleep } from "node:timers/promises";

const FILES = "https://www.googleapis.com/drive/v3/files";
const UPLOADS = "https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable";

export const FOLDER = "application/vnd.google-apps.folder";

/** How long to wait before each new try, when Google or the line is down. */
export const waits = [2_000, 10_000, 30_000];

async function patiently(work) {
  for (const wait of [...waits, null]) {
    try {
      return await work();
    } catch (error) {
      if (!error.passing || wait === null) throw error;
      await sleep(wait);
    }
  }
}

const problem = (what, why, passing) => Object.assign(new Error(`${what}: ${why}`), { passing });

async function request(what, url, init) {
  let response;
  let text;
  try {
    response = await fetch(url, { ...init, signal: AbortSignal.timeout(60_000) });
    text = await response.text();
  } catch (error) {
    throw problem(what, `no answer (${error.cause?.code ?? error.name})`, true);
  }
  let body = {};
  try {
    body = JSON.parse(text);
  } catch {
    // Deleting is answered with nothing at all.
  }
  if (response.ok) return { body, headers: response.headers };

  // The sign-in and Drive each have their own way of saying it.
  const { error, error_description: more } = body;
  const why = error?.message ?? [error, more].filter(Boolean).join(", ");
  const passing = response.status === 429 || response.status >= 500;
  throw problem(what, `${why || "no reason given"} (${response.status})`, passing);
}

/** Trades one kind of Google key for another. */
export const askForKey = (form) =>
  patiently(async () => {
    const { body } = await request("Signing in to Google", "https://oauth2.googleapis.com/token", {
      method: "POST",
      body: new URLSearchParams(form),
    });
    return body;
  });

/** Opens Drive with the key that scripts/backup/set-drive-key.mjs stored. */
export async function openDrive(key) {
  for (const name of ["DRIVE_CLIENT_ID", "DRIVE_CLIENT_SECRET", "DRIVE_REFRESH_TOKEN"]) {
    if (!key[name]) throw new Error(`${name} is missing: run scripts/backup/set-drive-key.mjs`);
  }
  const { access_token: pass } = await askForKey({
    client_id: key.DRIVE_CLIENT_ID,
    client_secret: key.DRIVE_CLIENT_SECRET,
    refresh_token: key.DRIVE_REFRESH_TOKEN,
    grant_type: "refresh_token",
  });
  const drive = (what, url, { headers, ...init } = {}) =>
    request(what, url, { ...init, headers: { ...headers, authorization: `Bearer ${pass}` } });
  const create = (what, url, file) =>
    drive(what, url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(file),
    });

  const look = (id) =>
    patiently(async () => {
      const fields = "md5Checksum,trashed";
      return (await drive("Looking in Drive", `${FILES}/${id}?fields=${fields}`)).body;
    });

  return {
    look,

    find: (q) =>
      patiently(async () => {
        const query = new URLSearchParams({ q, fields: "files(id,name)", pageSize: "1000" });
        const { body } = await drive("Searching Drive", `${FILES}?${query}`);
        return body.files;
      }),

    makeFolder: (name, parent) =>
      patiently(async () => {
        const file = { name, mimeType: FOLDER, parents: parent && [parent] };
        const { body } = await create("Making a folder", `${FILES}?fields=id`, file);
        return body.id;
      }),

    /** Uploads a file, and makes sure Drive holds exactly what was sent. */
    store: (name, bytes, parent) =>
      patiently(async () => {
        const file = { name, parents: [parent] };
        const { headers } = await create(`Starting on ${name}`, `${UPLOADS}&fields=id`, file);
        const { body } = await drive(`Uploading ${name}`, headers.get("location"), {
          method: "PUT",
          body: bytes,
        });
        const { md5Checksum } = await look(body.id);
        if (md5Checksum !== createHash("md5").update(bytes).digest("hex")) {
          throw problem(`Uploading ${name}`, "Drive holds something else than was sent");
        }
        return body.id;
      }),

    /** Deletes for good, not to the bin. A folder takes everything in it along. */
    remove: (id) =>
      patiently(() => drive("Deleting from Drive", `${FILES}/${id}`, { method: "DELETE" })),
  };
}
