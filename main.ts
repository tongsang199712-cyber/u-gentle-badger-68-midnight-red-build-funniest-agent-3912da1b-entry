// Midnight Red Build: Funniest Agent Excuse
//
// The joke: an AI coding agent at midnight, build still red. The twist is
// that the flaky test — the one test famous for failing at random — has just
// PASSED, which is worse news, not better: it means the code now fails in a
// way even the agent that wrote it cannot reproduce. The agent then spins
// that as progress, because an agent that cannot reproduce its own failure
// is still, technically, making a new kind of failure. The agent voice
// ("even I can't reproduce", "honestly, that's progress"), the concrete
// midnight detail (flaky test, red build), and the failing build itself
// together land the punchline.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const LINE: string =
  "It's midnight, the build's still red, and the flaky test just passed — so now my code fails in a way even I can't reproduce, and honestly, that's progress.";

const OUTPUT_PATH = "/output/entry.txt";

/** Enforce the entry gate: the line must be 1-180 characters long. */
function assertLineGate(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error(`Line length ${line.length} is outside the 1-180 gate`);
  }
}

/**
 * Verify the written file with three independent checks:
 *  1. content — the bytes read back decode to exactly the original line;
 *  2. characters — the character count matches the original line;
 *  3. bytes — the UTF-8 byte length matches Buffer.byteLength(LINE),
 *     which catches encoding drift that a character count alone would
 *     miss (the line contains an em dash, a multi-byte character).
 * Also rejects a trailing newline, which the format forbids.
 * Returns the verified content on success.
 */
function verifyEntry(expected: string): string {
  const readBack: string = readFileSync(OUTPUT_PATH, "utf8");

  if (readBack !== expected) {
    throw new Error("Verification failed: file content does not match the line");
  }
  if (readBack.length !== expected.length) {
    throw new Error(
      `Verification failed: expected ${expected.length} characters, got ${readBack.length}`,
    );
  }
  const expectedBytes = Buffer.byteLength(expected, "utf8");
  const actualBytes = Buffer.byteLength(readBack, "utf8");
  if (actualBytes !== expectedBytes) {
    throw new Error(
      `Verification failed: expected ${expectedBytes} bytes, got ${actualBytes}`,
    );
  }
  if (readBack.endsWith("\n")) {
    throw new Error("Verification failed: file must not end with a newline");
  }

  return readBack;
}

function main(): void {
  assertLineGate(LINE);

  mkdirSync("/output", { recursive: true });

  // Write the line with no trailing newline.
  writeFileSync(OUTPUT_PATH, LINE, "utf8");

  const verified = verifyEntry(LINE);

  console.log(`Verified: ${verified.length} characters`);
  console.log(verified);
}

main();
