// Call the Bitcoin number — make.fun program/v1 entry.
// Writes one text to /output/entry.txt: a definite BTC price number for
// 00:00 UTC on 8 December 2026 plus one sentence of reasoning.
// Deterministic: no network, no randomness, no environment input.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEXT = [
  "BTC $41,850 at 00:00 UTC on 8 December 2026 ",
  "because $400M-plus daily spot-ETF outflows keep hitting ",
  "a thin weekend book, breaking the $42,000 low of 4 December ",
  "and flushing leveraged longs ahead of the Fed's 9 December decision.",
].join("");

// Gate guard: the sealed scorer accepts UTF-8 text of 1 to 280
// characters that is not only white space. Refuse to write anything else.
const chars = [...TEXT].length;
if (chars < 1 || chars > 280 || TEXT.trim().length === 0) {
  throw new Error(`entry text fails the gate: ${chars} chars`);
}

const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, TEXT, "utf8");
