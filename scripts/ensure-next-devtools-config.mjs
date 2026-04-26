/**
 * Next.js 15 dev reads `.next/cache/next-devtools-config.json` with JSON.parse.
 * If that file exists but is empty/truncated, dev throws:
 * SyntaxError: Unexpected end of JSON input
 * This script resets invalid/missing content to `{}` before dev/build.
 */
import { existsSync } from "fs";
import { mkdir, readFile, writeFile } from "fs/promises";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const nextDir = join(root, ".next");
const cacheDir = join(nextDir, "cache");
const configPath = join(cacheDir, "next-devtools-config.json");

async function main() {
  if (!existsSync(nextDir)) return;

  await mkdir(cacheDir, { recursive: true });

  let needsWrite = false;
  if (!existsSync(configPath)) {
    needsWrite = true;
  } else {
    const raw = await readFile(configPath, "utf8");
    if (!raw.trim()) {
      needsWrite = true;
    } else {
      try {
        JSON.parse(raw);
      } catch {
        needsWrite = true;
      }
    }
  }

  if (needsWrite) {
    await writeFile(configPath, "{}\n", "utf8");
  }
}

main().catch(() => {});
