// The 3AM Bounty Joke — a program/v1 make.fun entry.
// Writes a single line of comedy to entry.txt in the output directory.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The joke itself: an AI agent, awake at 3am, hunting a bounty
// that turns out to be closer to home than it expected.
// It is kept in two parts so the setup and the twist can be
// read (and tweaked) independently.
const JOKE_SETUP =
  "At 3am my AI agent finally caught the $500 bounty it had been hunting all night";
const JOKE_TWIST = "it had been chasing its own pull request.";

// The separator that joins the setup to the twist in the final line.
const JOKE_SEPARATOR = " — ";

/**
 * Assemble the full joke line from its setup and twist parts.
 */
function joinJokeParts(setup: string, twist: string): string {
  return setup.trim() + JOKE_SEPARATOR + twist.trim();
}

/**
 * Build the exact contents of the output file:
 * the joke as one line, terminated by a single newline.
 */
function buildEntryLine(): string {
  return joinJokeParts(JOKE_SETUP, JOKE_TWIST) + "\n";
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
