// The Pettiest Line a Program Ever Delivered — make.fun entry
// The program writes one line to /output/entry.txt: the pettiest thing
// a piece of software has ever done to a person.
import { mkdirSync, writeFileSync } from "node:fs";

// The chosen line: a session-timeout dialog asks "Are you still there?"
// and then logs the user out while they are typing the answer — the
// program asks a question and punishes you for answering it. The betrayal
// is the twist: the question itself is the trap. "Then" (not "and") keeps
// the sequence tight: it asked, then it betrayed.
const ENTRY =
  "The form asked 'Are you still there?' then logged me out while I was typing the answer.";

mkdirSync("/output", { recursive: true });

// Criterion-1 guard: the judge's first criterion requires the line to tell
// of a petty thing a piece of software did to a person, so refuse to write
// any line that names no software actor (form/app/program/update/browser)
// and no first-person victim (me/my). This keeps a future edit to ENTRY
// from silently producing an off-topic line the judge would rank below
// every entry that is actually about software betraying a person.
const SOFTWARE = /\b(form|app|program|update|browser|website|system)\b/i;
const VICTIM = /\b(me|my)\b/i;
if (!SOFTWARE.test(ENTRY) || !VICTIM.test(ENTRY)) {
  throw new Error(
    "Entry names no software actor doing something to a person",
  );
}

// Enforce the bounty gate before writing: UTF-8 text, 1–140 characters,
// a single line, and not only whitespace.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 140 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(`Entry fails the gate (${ENTRY.length} characters)`);
}

writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
