// Bitcoin Price Tomorrow entry: copies the price call in entry.txt to the
// grader output directory and verifies the copy is byte-identical.
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.txt");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");

function sha256(path: string): string {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const before = sha256(source);
const after = sha256(target);
if (before !== after) {
  console.error(`SHA-256 mismatch: source ${before} != output ${after}`);
  process.exit(1);
}
console.log(`Wrote ${target} (sha256 ${after})`);
