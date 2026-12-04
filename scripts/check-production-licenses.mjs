import { readFileSync } from "node:fs";

const allowed = new Set(["0BSD", "Apache-2.0", "Apache-2.0 OR MIT", "ISC", "MIT"]);
const manifest = JSON.parse(
  readFileSync(new URL("../apps/desktop/package.json", import.meta.url), "utf8"),
);
const report = JSON.parse(readFileSync(0, "utf8").replace(/^\uFEFF/, ""));
const records = Object.entries(report);

if (records.length === 0) {
  throw new Error("No production licenses found. Scan the @xushu/desktop workspace.");
}

const covered = new Set();
const inventory = [];
for (const [license, packages] of records) {
  if (!Array.isArray(packages) || packages.length === 0 || !allowed.has(license)) {
    throw new Error(`Unreviewed or unknown production license: ${license}`);
  }
  for (const entry of packages) {
    if (
      entry.license !== license ||
      typeof entry.name !== "string" ||
      !Array.isArray(entry.versions) ||
      entry.versions.length === 0
    ) {
      throw new Error(`Incomplete production license record: ${entry.name}`);
    }
    covered.add(entry.name);
    inventory.push({ name: entry.name, versions: entry.versions, license });
  }
}

const missing = Object.keys(manifest.dependencies).filter((name) => !covered.has(name));
if (missing.length > 0) {
  throw new Error(`Production inventory omits: ${missing.join(", ")}`);
}

console.log(JSON.stringify(inventory, null, 2));
