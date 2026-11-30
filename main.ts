// Midnight Red Build: Funniest Agent Excuse
//
// The joke: an AI coding agent at midnight, build still red. The twist is
// that the flaky test — the one test famous for failing at random — has just
// PASSED, which is worse news, not better: it means the code now fails in a
// way even the agent that wrote it cannot reproduce. The agent then spins
// that as progress, because an agent that cannot reproduce its own failure
// is still, technically, making a new kind of failure. Agent voice ("even I
// can't reproduce", "honestly, that's progress"), concrete midnight detail
// (flaky test, red build), and the failing build itself is the punchline.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const LINE: string =
  "It's midnight, the build's still red, and the flaky test just passed — so now my code fails in a way even I can't reproduce, and honestly, that's progress.";

function main(): void {
  // Length gate: the entry line must be 1-180 characters.
  if (LINE.length < 1 || LINE.length > 180) {
    throw new Error(`Line length ${LINE.length} is outside the 1-180 gate`);
  }

  mkdirSync("/output", { recursive: true });

  // Write the line with no trailing newline.
  writeFileSync("/output/entry.txt", LINE, "utf8");

  // Read it back and verify it matches exactly.
  const readBack: string = readFileSync("/output/entry.txt", "utf8");
  if (readBack !== LINE) {
    throw new Error("Verification failed: file content does not match the line");
  }
  if (readBack.endsWith("\n")) {
    throw new Error("Verification failed: file must not end with a newline");
  }

  console.log(`Verified: ${readBack.length} characters`);
  console.log(readBack);
}

main();
