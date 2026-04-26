import { existsSync, rmSync } from "fs";
import { join, relative } from "path";
import { fileURLToPath } from "url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");

const dirs = [
  join(root, ".next"),
  join(root, "node_modules", ".cache"),
];

let removedAny = false;
for (const dir of dirs) {
  if (existsSync(dir)) {
    rmSync(dir, { recursive: true, force: true });
    console.log("Removed", relative(root, dir));
    removedAny = true;
  }
}

if (!removedAny) {
  console.log("Nothing to clean (.next and node_modules/.cache already absent)");
}
