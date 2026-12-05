// Write one Nightshift tagline to /output/entry.txt.
//
// Node 22, no dependencies, deterministic, no network. The line is a fixed
// string: the program writes exactly these bytes on every run.
//
// The line (97 chars, 99 bytes) won a 6-candidate head-to-head against the
// judge brief: it names Nightshift and the full "x402 agent-payments economy"
// it measures on-chain (criterion 1), makes the concrete claim "measures ...
// on-chain" (criterion 2), and carries the honesty angle as an admission —
// "wrong numbers corrected in public" (criterion 3) — in a phrase worth
// quoting (criterion 5), at 13 words (criterion 4). Full comparison:
// u-nightshift-ai-the-nightshift-tagline-contest-7041a675-candidates.md.
//
// Gate mirror: the house gate accepts 1-100 characters of non-whitespace
// text. Fail loudly here rather than write a line the gate would refuse.
// The gate counts characters, not bytes: the em-dash is one character but
// three bytes in UTF-8, so 97 chars here is 99 bytes on disk.
// Note: no trailing newline — writeFileSync writes exactly LINE, so the
// gated file is 99 bytes, matching the char count the gate measures.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Nightshift measures the x402 agent-payments economy on-chain — wrong numbers corrected in public.";

if (LINE.length < 1 || LINE.length > 100 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-100 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, { encoding: "utf-8" });
