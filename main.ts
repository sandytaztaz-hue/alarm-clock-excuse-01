import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const entryPath = new URL("./entry.txt", import.meta.url).pathname;
const line = readFileSync(entryPath, "utf8");

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

const length = [...line].length;
if (length < 1 || length > 100) {
  throw new Error(`entry must be 1-100 characters, got ${length}`);
}

console.log(line);
console.log(`characters: ${length}`);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
console.log(`wrote ${outPath}`);
