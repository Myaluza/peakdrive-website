// Gives the backup job its key to Google Drive. Run it once, and again if Google ever
// stops accepting the key:
//   node scripts/backup/set-drive-key.mjs
//
// The key only reaches files it made itself. It goes from Google straight into this repo's
// environment `backup`, which gives it to main only. It's never shown, or saved on this PC.
// Needs gh, signed in.
import { execFileSync, spawn } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import { createServer } from "node:http";
import { createInterface } from "node:readline";
import { Writable } from "node:stream";
import { FOLDER, askForKey, openDrive } from "./drive.mjs";

const REPO = "Myaluza/peakdrive-website";
const SCOPE = "https://www.googleapis.com/auth/drive.file";
const HOME = "Phanda automatic backups";

/** Asks for each value in turn, showing nothing of what's typed or pasted. */
async function askHidden(...questions) {
  const nowhere = new Writable({ write: (_text, _encoding, done) => done() });
  const { isTTY: terminal } = process.stdin;
  const lines = createInterface({ input: process.stdin, output: nowhere, terminal });
  lines.on("SIGINT", () => process.exit(1));
  // Keeps what arrives early, so two lines pasted at once both count.
  const typed = lines[Symbol.asyncIterator]();
  const answers = [];
  for (const question of questions) {
    process.stdout.write(`${question}: `);
    const { value = "" } = await typed.next();
    answers.push(value.trim());
    console.log(`(${answers.at(-1).length} characters)`);
  }
  lines.close();
  return answers;
}

/** Opens Google's page in the browser, and waits for what it sends back to this PC. */
async function askPermission(clientId) {
  const state = randomBytes(32).toString("base64url");
  const verifier = randomBytes(32).toString("base64url");
  const server = createServer();
  await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
  const back = `http://127.0.0.1:${server.address().port}`;
  const page = `https://accounts.google.com/o/oauth2/v2/auth?${new URLSearchParams({
    client_id: clientId,
    redirect_uri: back,
    response_type: "code",
    scope: SCOPE,
    state,
    code_challenge: createHash("sha256").update(verifier).digest("base64url"),
    code_challenge_method: "S256",
    access_type: "offline",
    prompt: "select_account consent",
  })}`;
  console.log(`\nYour browser opens Google's page now. If it doesn't, open this:\n${page}\n`);
  const browser = ["url.dll,FileProtocolHandler", page];
  spawn("rundll32", browser, { detached: true, stdio: "ignore" }).unref();

  const answer = await new Promise((resolve) => {
    server.on("request", (request, response) => {
      const said = new URL(request.url, back).searchParams;
      const ours = said.get("state") === state;
      response.writeHead(ours ? 200 : 404, { "content-type": "text/plain" });
      response.end(ours ? "Thank you. Close this tab and look at the terminal." : "");
      if (ours) resolve(said);
    });
  });
  server.close();
  server.closeAllConnections();
  if (!answer.has("code")) throw new Error(`Google says ${answer.get("error")}`);
  return { code: answer.get("code"), code_verifier: verifier, redirect_uri: back };
}

try {
  execFileSync("gh", ["auth", "status"], { stdio: "ignore" });
} catch {
  console.error("STOPPED: gh isn't signed in. Run gh auth login first.");
  process.exit(1);
}

try {
  console.log(`This lets the backup job store its files in your Google Drive. It can't see
anything else in there.

Copy both values from Google's "OAuth client created" window. Nothing shows as you
paste them. Google shows the secret only once. If you closed that window, make a new
client of the type "Desktop app" at https://console.cloud.google.com/auth/clients
`);
  const [DRIVE_CLIENT_ID, DRIVE_CLIENT_SECRET] = await askHidden("Client ID", "Client secret");
  if (!DRIVE_CLIENT_ID.endsWith(".apps.googleusercontent.com")) {
    throw new Error("that isn't a client ID, which ends in .apps.googleusercontent.com");
  }
  const granted = await askForKey({
    ...(await askPermission(DRIVE_CLIENT_ID)),
    client_id: DRIVE_CLIENT_ID,
    client_secret: DRIVE_CLIENT_SECRET,
    grant_type: "authorization_code",
  });
  if (!granted.scope?.split(" ").includes(SCOPE)) throw new Error("Google Drive wasn't allowed");
  // The backups would stop without a word on the day it ends.
  if (granted.refresh_token_expires_in) {
    const days = Math.round(granted.refresh_token_expires_in / 86_400);
    throw new Error(`that permission ends after ${days} day(s): allow it without an end`);
  }

  // From here on with the lasting key alone, the way the job does it.
  const key = { DRIVE_CLIENT_ID, DRIVE_CLIENT_SECRET, DRIVE_REFRESH_TOKEN: granted.refresh_token };
  const drive = await openDrive(key);
  const [home] = await drive.find(
    `name = '${HOME}' and mimeType = '${FOLDER}' and trashed = false`,
  );
  key.DRIVE_FOLDER_ID = home?.id ?? (await drive.makeFolder(HOME));
  await drive.remove(await drive.store("trial.txt", randomBytes(1000), key.DRIVE_FOLDER_ID));
  console.log("Storing a file in Google Drive works, and so does deleting it.");

  for (const [name, value] of Object.entries(key)) {
    execFileSync("gh", ["secret", "set", name, "-R", REPO, "--env", "backup"], {
      input: value,
      stdio: ["pipe", "ignore", "inherit"],
    });
  }
  console.log(`\nDONE: backups go into the folder "${HOME}" in your Google Drive.`);
} catch (error) {
  console.error(`\nSTOPPED: ${error.message}. Sort that out, then run this again.`);
  process.exitCode = 1;
}
