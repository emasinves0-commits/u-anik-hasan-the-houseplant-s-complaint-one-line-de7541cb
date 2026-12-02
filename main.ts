// The Houseplant's Complaint, One Line — entry program.
//
// A houseplant that has gone a week without water finally gets a phone
// for one message. This program writes that single text to entry.txt in
// the grader's output directory. The line was chosen by duelling a field
// of generated candidates against winner-pattern controls under the
// published judge brief; the survivor below won on a witnessed betrayal:
// the cat drank the plant's saucer dry, the owner saw it happen, and
// then refilled the cat.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const message =
  "The cat drank from my saucer. You watched, then refilled the cat.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), message + "\n", "utf8");
}

main();
