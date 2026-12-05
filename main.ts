// The Rice Cooker Finally Speaks — one line in the voice of a rice cooker,
// written to /output/entry.txt.
//
// The line: a cooker left idling on keep-warm since Tuesday, still
// waiting on someone who keeps promising dinner "in a minute". Three beats,
// deadpan, and the punchline is the last two words — the keep-warm setting
// left running for days is a detail only the rice cooker sitting on the
// counter would know, night after night.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I've been on keep-warm since Tuesday. You keep saying you'll eat 'in a minute.' It's Friday.";

// The gate in the kit's RULES.txt: /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only whitespace. Fail loudly here instead of
// shipping an entry the gate would refuse.
function validate_entry(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1–140 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

validate_entry(LINE);

// Only create the output directory if needed and write the file; never
// remove /output itself — on the grader it is a volume mount.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Round-trip: read back what was written and assert it is byte-for-byte
// the line, so a truncated or mangled write can never slip through.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("round-trip check failed: entry.txt does not match the line");
}
