// Loaded before a backup script (node --import), so it meets the made-up Google in
// backup.test.ts instead of the real one, without a line in the script itself.
import childProcess from "node:child_process";
import { syncBuiltinESMExports } from "node:module";
import { waits } from "../scripts/backup/drive.mjs";

const madeUp = (address) =>
  String(address).replace(/^https:\/\/([a-z0-9]+)\.google(apis)?\.com/, `${process.env.GOOGLE}/$1`);

const { fetch } = globalThis;
globalThis.fetch = (address, init) => fetch(madeUp(address), init);

waits.fill(1);

// Opening the browser: someone answers Google's page. A browser also asks for an icon.
childProcess.spawn = (_program, [, page]) => {
  const icon = `${new URL(page).searchParams.get("redirect_uri")}/favicon.ico`;
  fetch(icon).then(() => fetch(madeUp(page)));
  return { unref() {} };
};

// gh writes down what it's told.
childProcess.execFileSync = (_program, args, { input } = {}) => {
  fetch(`${process.env.GOOGLE}/gh`, { method: "POST", body: JSON.stringify({ args, input }) });
};
syncBuiltinESMExports();
