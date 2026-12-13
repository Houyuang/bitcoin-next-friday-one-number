import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC $51,200 Fri Dec 18: spot ETFs drew $571M week to Dec 11, ending 6 weeks of $7.78B outflows, and $48k is now support on Coinbase spot; dead below $46,900.";

if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.includes("\n")) {
  throw new Error("entry violates gate: 1-160 chars, single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

const bytes = Buffer.from(ENTRY, "utf8");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const dir = outDir.endsWith("entry.txt") ? outDir.slice(0, -"entry.txt".length) : outDir;
mkdirSync(dir || ".", { recursive: true });
const filePath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
writeFileSync(filePath, bytes);
process.stdout.write(bytes);
