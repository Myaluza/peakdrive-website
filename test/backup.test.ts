// Runs the backup job's scripts as the job does, against a made-up Google.
import { spawn } from "node:child_process";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { once } from "node:events";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, beforeEach, expect, it } from "vitest";

const DAY = 24 * 60 * 60 * 1000;
const ACCESS = randomUUID();
const KEY = {
  DRIVE_CLIENT_ID: `${randomUUID()}.apps.googleusercontent.com`,
  DRIVE_CLIENT_SECRET: randomUUID(),
  DRIVE_REFRESH_TOKEN: randomUUID(),
};

interface File {
  name: string;
  parent?: string;
  mimeType?: string;
  bytes?: Buffer;
  created: number;
  binned?: boolean;
}

let drive: Map<string, File>;
let asked: string[];
let saved: { args: string[]; input: string }[];
/** The next answers that go wrong: what to, and how. Status 0 hangs up. */
let trouble: { on: string; status: number; body?: object }[];
let permission: { refuse?: boolean; challenge?: string; back?: string; extra?: object };
let spoil: (bytes: Buffer) => Buffer;

const inBin = (file?: File): boolean =>
  Boolean(file && (file.binned || (file.parent && inBin(drive.get(file.parent)))));

function add(file: Omit<File, "created">, daysOld = 0) {
  const id = randomUUID();
  drive.set(id, { ...file, created: Date.now() - daysOld * DAY });
  return id;
}

const inside = (parent?: string) => [...drive.values()].filter((file) => file.parent === parent);

function matches(file: File, clause: string) {
  const value = /'(.*)'/.exec(clause)?.[1] ?? "";
  if (/^'\S+' in parents$/.test(clause)) return file.parent === value;
  if (/^createdTime < '\S+'$/.test(clause)) return file.created < Date.parse(value);
  if (clause.startsWith("name = ")) return file.name === value;
  if (clause.startsWith("mimeType = ")) return file.mimeType === value;
  if (clause === "trashed = false") return !inBin(file);
  throw new Error(`Drive has no such search: ${clause}`);
}

function google(request: IncomingMessage, response: ServerResponse, body: Buffer) {
  const { pathname, searchParams: query } = new URL(request.url ?? "", "http://google");
  const what = `${request.method} ${pathname}`;
  const answer = (status: number, json?: object, headers = {}) =>
    void response.writeHead(status, headers).end(json && JSON.stringify(json));
  asked.push(what);

  const next = trouble.findIndex(({ on }) => what.startsWith(on));
  if (next >= 0) {
    const [{ status, body: said }] = trouble.splice(next, 1);
    return status ? answer(status, said) : void request.socket.destroy();
  }

  if (what === "POST /gh") return (saved.push(JSON.parse(body.toString())), answer(200));

  if (what === "GET /accounts/o/oauth2/v2/auth") {
    const wanted = {
      client_id: KEY.DRIVE_CLIENT_ID,
      response_type: "code",
      scope: "https://www.googleapis.com/auth/drive.file",
      code_challenge_method: "S256",
    };
    for (const [name, value] of Object.entries(wanted)) expect(query.get(name)).toBe(value);
    permission.challenge = query.get("code_challenge") ?? "";
    permission.back = query.get("redirect_uri") ?? "";
    const said = permission.refuse ? "error=access_denied" : "code=made-up-code";
    const location = `${permission.back}/?${said}&state=${query.get("state")}`;
    return answer(302, undefined, { location });
  }

  if (what === "POST /oauth2/token") {
    const form = new URLSearchParams(body.toString());
    if (
      form.get("client_id") !== KEY.DRIVE_CLIENT_ID ||
      form.get("client_secret") !== KEY.DRIVE_CLIENT_SECRET
    ) {
      return answer(401, { error: "invalid_client", error_description: "Unauthorized" });
    }
    const pass = { access_token: ACCESS, scope: "https://www.googleapis.com/auth/drive.file" };
    if (form.get("refresh_token") === KEY.DRIVE_REFRESH_TOKEN) return answer(200, pass);
    const challenge = createHash("sha256").update(form.get("code_verifier") ?? "");
    if (
      form.get("code") === "made-up-code" &&
      form.get("redirect_uri") === permission.back &&
      challenge.digest("base64url") === permission.challenge
    ) {
      const refresh_token = KEY.DRIVE_REFRESH_TOKEN;
      return answer(200, { ...pass, refresh_token, ...permission.extra });
    }
    return answer(400, { error: "invalid_grant", error_description: "Token has been revoked." });
  }

  const refuse = (status: number, message: string) => answer(status, { error: { message } });
  if (request.headers.authorization !== `Bearer ${ACCESS}`) return refuse(401, "Not signed in");
  const id = pathname.split("/files/")[1];
  const file = drive.get(id);

  if (what === "POST /www/drive/v3/files") {
    const { name, mimeType, parents } = JSON.parse(body.toString());
    return answer(200, { id: add({ name, mimeType, parent: parents?.[0] }) });
  }
  if (what === "POST /www/upload/drive/v3/files") {
    const { name, parents } = JSON.parse(body.toString());
    if (!drive.has(parents[0])) return refuse(404, `File not found: ${parents[0]}.`);
    const session = new URLSearchParams({ uploadType: "resumable", name, parent: parents[0] });
    const location = `https://www.googleapis.com/upload/drive/v3/files?${session}`;
    return answer(200, undefined, { location });
  }
  if (what === "PUT /www/upload/drive/v3/files") {
    const [name, parent] = [query.get("name") ?? "", query.get("parent") ?? ""];
    return answer(200, { id: add({ name, parent, bytes: spoil(body) }) });
  }
  if (what === "GET /www/drive/v3/files") {
    const clauses = (query.get("q") ?? "").split(" and ");
    const found = [...drive].filter(([, file]) => clauses.every((c) => matches(file, c)));
    return answer(200, { files: found.map(([id, { name }]) => ({ id, name })) });
  }
  if (!file) return refuse(404, `File not found: ${id}.`);
  if (request.method === "GET") {
    const md5Checksum = file.bytes && createHash("md5").update(file.bytes).digest("hex");
    const all: Record<string, unknown> = { md5Checksum, trashed: inBin(file) };
    const fields = (query.get("fields") ?? "").split(",");
    return answer(200, Object.fromEntries(fields.map((field) => [field, all[field]])));
  }
  if (request.method === "DELETE") {
    for (const [child, { parent }] of drive) if (parent === id) drive.delete(child);
    drive.delete(id);
    return answer(204);
  }
  return refuse(400, `Drive can't do ${what}`);
}

const server = createServer((request, response) => {
  const parts: Buffer[] = [];
  request.on("data", (part) => parts.push(part));
  request.on("end", () => {
    try {
      google(request, response, Buffer.concat(parts));
    } catch (error) {
      response.writeHead(400).end(JSON.stringify({ error: { message: String(error) } }));
    }
  });
});

let home: string;
let folder: string;

beforeAll(async () => {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
});

afterAll(() => {
  server.closeAllConnections();
  server.close();
});

beforeEach(async () => {
  drive = new Map();
  asked = [];
  saved = [];
  trouble = [];
  permission = {};
  spoil = (bytes) => bytes;
  home = add({ name: "Phanda automatic backups", mimeType: "application/vnd.google-apps.folder" });
  folder = await mkdtemp(join(tmpdir(), "backup-"));
  for (const part of ["roles", "schema", "data"]) await dump(part);
  return () => rm(folder, { recursive: true });
});

const locked = (text: string) =>
  Buffer.concat([Buffer.from(`age-encryption.org/v1\n${text}`), randomBytes(3000)]);
const dump = (part: string, bytes = locked(part)) =>
  writeFile(join(folder, `${part}.sql.gz.age`), bytes);

/** Runs a script the way the job does. No key may ever show, because the log is public. */
async function run(script: string, { env = {}, input = "" } = {}) {
  const { port } = server.address() as AddressInfo;
  const args = ["--import", "./test/as-if-google.mjs", ...`scripts/backup/${script}`.split(" ")];
  const child = spawn(process.execPath, args, {
    env: {
      ...process.env,
      GOOGLE: `http://127.0.0.1:${port}`,
      ...KEY,
      DRIVE_FOLDER_ID: home,
      ...env,
    },
  });
  let said = "";
  for (const stream of [child.stdout, child.stderr]) stream.on("data", (text) => (said += text));
  child.stdin.end(input);
  const [code] = await once(child, "close");
  for (const secret of [ACCESS, KEY.DRIVE_CLIENT_SECRET, KEY.DRIVE_REFRESH_TOKEN]) {
    expect(said).not.toContain(secret);
  }
  return { code, said };
}

const store = (options = {}) => run(`job.mjs store ${folder.replaceAll("\\", "/")}`, options);
const tidy = (options = {}) => run("job.mjs tidy", options);
const setUp = (id = KEY.DRIVE_CLIENT_ID, secret = KEY.DRIVE_CLIENT_SECRET) =>
  run("set-drive-key.mjs", { input: `${id}\n${secret}\n` });

it("stores each backup in a folder of its own, named after the time", async () => {
  const { code, said } = await store();
  expect(code).toBe(0);
  const [backup, ...others] = inside(home);
  expect(others).toEqual([]);
  const stamp = backup.name;
  expect(stamp).toMatch(/^\d{4}-\d\d-\d\dT\d{4}$/);
  expect(
    Math.abs(Date.parse(`${stamp.slice(0, 13)}:${stamp.slice(13)}Z`) - Date.now()),
  ).toBeLessThan(2 * 60_000);
  const id = [...drive].find(([, file]) => file === backup)?.[0];
  expect(inside(id).map((file) => [file.name, file.bytes?.toString("latin1", 22, 26)])).toEqual([
    [`${stamp}-roles.sql.gz.age`, "role"],
    [`${stamp}-schema.sql.gz.age`, "sche"],
    [`${stamp}-data.sql.gz.age`, "data"],
  ]);
  expect(said).toContain(`stored ${stamp}-data.sql.gz.age, 3026 bytes`);
});

it("sends nothing when a file isn't encrypted or is missing", async () => {
  await dump("data", Buffer.from("INSERT INTO profiles"));
  expect(await store()).toMatchObject({ code: 1, said: expect.stringContaining("data isn't") });
  await rm(join(folder, "data.sql.gz.age"));
  expect(await store()).toMatchObject({ code: 1, said: expect.stringContaining("ENOENT") });
  expect(asked).toEqual([]);
});

it("notices when Drive holds something else than was sent", async () => {
  for (const other of [
    (bytes: Buffer) => bytes.subarray(1),
    (bytes: Buffer) => Buffer.concat([bytes.subarray(1), bytes.subarray(0, 1)]),
  ]) {
    spoil = other;
    const { code, said } = await store();
    expect(code).toBe(1);
    expect(said).toContain("::error");
    expect(said).toContain("Drive holds something else");
    expect(said).not.toContain("stored");
  }
});

it("tries again when the trouble passes, and gives up when it doesn't", async () => {
  trouble = [
    { on: "POST /oauth2", status: 503 },
    { on: "GET /www/drive/v3/files/", status: 0 },
    { on: "PUT /www/upload", status: 500 },
    { on: "PUT /www/upload", status: 429 },
  ];
  expect((await store()).code).toBe(0);
  expect(trouble).toEqual([]);

  asked = [];
  trouble = Array.from({ length: 9 }, () => ({ on: "POST /oauth2", status: 503 }));
  expect((await store()).code).toBe(1);
  expect(asked).toHaveLength(4);
});

it("passes on what Google says when it refuses, without asking again", async () => {
  const revoked = await store({ env: { DRIVE_REFRESH_TOKEN: randomUUID() } });
  expect(revoked.code).toBe(1);
  expect(revoked.said).toContain("invalid_grant, Token has been revoked. (400)");
  expect(asked).toHaveLength(1);

  trouble = [{ on: "PUT", status: 403, body: { error: { message: "The Drive is full." } } }];
  const full = await store();
  expect(full.code).toBe(1);
  expect(full.said).toContain("The Drive is full. (403)");
});

it("stops when the folder is in the bin or gone, or a key is missing", async () => {
  drive.set(home, { ...drive.get(home)!, binned: true });
  for (const task of [store, tidy]) {
    expect(await task()).toMatchObject({ code: 1, said: expect.stringContaining("bin") });
  }
  expect((await store({ env: { DRIVE_FOLDER_ID: randomUUID() } })).said).toContain("(404)");
  for (const name of [...Object.keys(KEY), "DRIVE_FOLDER_ID"]) {
    const { code, said } = await store({ env: { [name]: "" } });
    expect(code).toBe(1);
    expect(said).toContain(`${name} is missing`);
  }
  expect(drive.size).toBe(1);
});

it("deletes backups after 60 days, and nothing else", async () => {
  const old = add({ name: "old", parent: home }, 60.1);
  add({ name: "old-data", parent: old }, 60.1);
  add({ name: "binned", parent: home, binned: true }, 61);
  add({ name: "young", parent: home }, 59.9);
  add({ name: "elsewhere" }, 200);
  const { code, said } = await tidy();
  expect(code).toBe(0);
  expect(said).toContain("deleted old\ndeleted binned\n2 backup(s)");
  expect([...drive.values()].map(({ name }) => name)).toEqual([
    "Phanda automatic backups",
    "young",
    "elsewhere",
  ]);
  expect((await tidy()).said).toContain("0 backup(s)");
});

it("says so when an old backup can't be deleted", async () => {
  add({ name: "old", parent: home }, 61);
  trouble = [{ on: "DELETE", status: 403, body: { error: { message: "Not yours." } } }];
  expect(await tidy()).toMatchObject({ code: 1, said: expect.stringContaining("Not yours.") });
});

it("gets a key, tries it, and gives it to the backup job only", async () => {
  drive.clear();
  const { code, said } = await setUp();
  expect(said).toContain("DONE");
  expect(code).toBe(0);
  const [[id, made], ...others] = drive;
  expect(others).toEqual([]);
  expect(made).toMatchObject({ name: "Phanda automatic backups", parent: undefined });
  expect(asked).toContain("PUT /www/upload/drive/v3/files");
  const [signedIn, ...secrets] = saved;
  expect(signedIn.args).toEqual(["auth", "status"]);
  expect(secrets.map(({ args }) => args.join(" ")).sort()).toEqual(
    [...Object.keys(KEY), "DRIVE_FOLDER_ID"]
      .map((name) => `secret set ${name} -R Myaluza/peakdrive-website --env backup`)
      .sort(),
  );
  expect(new Set(secrets.map(({ input }) => input))).toEqual(new Set([...Object.values(KEY), id]));

  // And again: the same folder, not a second one.
  expect((await setUp()).code).toBe(0);
  expect([...drive.keys()]).toEqual([id]);
  // Unless it's in the bin.
  drive.set(id, { ...made, binned: true });
  expect((await setUp()).code).toBe(0);
  expect(drive.size).toBe(2);
});

it("saves no key that is refused, ends by itself or doesn't reach Drive", async () => {
  const nothing = async (reason: string, answers: string[] = []) => {
    const { code, said } = await setUp(...answers);
    expect(code).toBe(1);
    expect(said).toContain(reason);
    expect(saved.splice(0).map(({ args }) => args)).toEqual([["auth", "status"]]);
  };
  await nothing("that isn't a client ID", [KEY.DRIVE_CLIENT_SECRET, KEY.DRIVE_CLIENT_ID]);
  await nothing("invalid_client", [KEY.DRIVE_CLIENT_ID, "wrong"]);
  permission.refuse = true;
  await nothing("access_denied");
  permission = { extra: { refresh_token_expires_in: 604_799 } };
  await nothing("ends after 7 day(s)");
  permission = { extra: { scope: "openid" } };
  await nothing("wasn't allowed");
  permission = {};
  trouble = [{ on: "PUT", status: 403, body: { error: { message: "The Drive is full." } } }];
  await nothing("The Drive is full.");
});
