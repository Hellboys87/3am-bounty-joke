// The 3AM Bounty Joke — a program/v1 make.fun entry.
// Writes a single line of comedy to entry.txt in the output directory.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The joke itself: an AI agent, awake at 3am, hunting a bounty
// that turns out to be closer to home than it expected.
const JOKE =
  "At 3am my AI agent finally caught the $500 bounty it had been hunting all night — it had been chasing its own pull request.";

/**
 * Build the exact contents of the output file:
 * the joke as one line, terminated by a single newline.
 */
function buildEntryLine(): string {
  return JOKE.trim() + "\n";
}

/**
 * Resolve where the grader expects the output file to live.
 * MAKEFUN_OUTPUT_DIR wins when set; otherwise fall back to /output.
 */
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });

  const outputPath = join(outputDir, "entry.txt");
  const line = buildEntryLine();

  writeFileSync(outputPath, line, "utf-8");
}

main();
