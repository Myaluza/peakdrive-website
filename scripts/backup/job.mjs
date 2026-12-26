// The parts of the backup job that use Google Drive (.github/workflows/backup.yml):
//   node scripts/backup/job.mjs store <folder>   stores the encrypted files in there
//   node scripts/backup/job.mjs tidy             deletes backups older than 60 days
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { openDrive } from "./drive.mjs";

// The Privacy policy promises that no backup gets older than 90 days. This leaves a month
// to notice that deleting has stopped.
const KEEP_DAYS = 60;

const key = process.env;

/** Opens Drive, and the folder every backup goes in. */
async function open() {
  if (!key.DRIVE_FOLDER_ID) throw new Error("DRIVE_FOLDER_ID is missing");
  const drive = await openDrive(key);
  // What goes into a folder in the bin is gone after 30 days.
  const { trashed } = await drive.look(key.DRIVE_FOLDER_ID);
  if (trashed) throw new Error("the backup folder is in Google Drive's bin: restore it there");
  return drive;
}

async function store(folder) {
  // The same names as a backup made on the PC: 2026-12-27T0137-data.sql.gz.age.
  const stamp = new Date().toISOString().slice(0, 16).replace(":", "");
  const files = [];
  for (const part of ["roles", "schema", "data"]) {
    const bytes = await readFile(join(folder, `${part}.sql.gz.age`));
    // Drivers' details must never leave GitHub's computer readable.
    if (!bytes.toString("latin1").startsWith("age-encryption.org/v1\n")) {
      throw new Error(`${part} isn't encrypted, so nothing was sent`);
    }
    files.push([`${stamp}-${part}.sql.gz.age`, bytes]);
  }

  const drive = await open();
  const home = await drive.makeFolder(stamp, key.DRIVE_FOLDER_ID);
  for (const [name, bytes] of files) {
    await drive.store(name, bytes, home);
    console.log(`stored ${name}, ${bytes.length} bytes`);
  }
}

async function tidy() {
  const drive = await open();
  const limit = new Date(Date.now() - KEEP_DAYS * 24 * 60 * 60 * 1000).toISOString();
  // Also the ones someone put in the bin.
  const old = await drive.find(`'${key.DRIVE_FOLDER_ID}' in parents and createdTime < '${limit}'`);
  for (const { id, name } of old) {
    await drive.remove(id);
    console.log(`deleted ${name}`);
  }
  console.log(`${old.length} backup(s) were older than ${KEEP_DAYS} days`);
}

const [task, folder] = process.argv.slice(2);
try {
  if (task === "store" && folder) await store(folder);
  else if (task === "tidy") await tidy();
  else throw new Error("say store <folder> or tidy");
} catch (error) {
  console.log(`::error title=Backup in Google Drive::${error.message}`);
  process.exitCode = 1;
}
