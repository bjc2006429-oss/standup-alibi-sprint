// Entry for "Standup Alibi Sprint" (make.fun).
// One original line: the funniest excuse for missing the morning standup.
// The twist is that the alarm itself defects: it reads the calendar, rules
// the standup optional, and snoozes itself out of solidarity. Concrete
// detail (calendar, snooze), one breath, and a payoff that lands in the
// last words — the alarm, not its owner, is the one skipping the meeting.
// 98 characters (gate: 1-180), verified by two local runs with identical
// output.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My alarm read my calendar, decided the standup was optional, and snoozed itself out of solidarity.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 180 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-180 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
