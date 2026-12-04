import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const desktop = new URL("../apps/desktop/", import.meta.url);
const require = createRequire(new URL("package.json", desktop));
const manifestPath = require.resolve("@tauri-apps/cli/package.json");
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const cli = resolve(dirname(manifestPath), manifest.bin.tauri);

// Pass the Cargo argument separator directly to Tauri. pnpm consumes it
// when the Tauri script is invoked through a workspace filter.
const result = spawnSync(
  process.execPath,
  [cli, "build", ...process.argv.slice(2), "--", "--locked"],
  { cwd: fileURLToPath(desktop), stdio: "inherit" },
);
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
