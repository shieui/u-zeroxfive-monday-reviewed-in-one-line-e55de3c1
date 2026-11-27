import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One-line review of a Monday, under 200 characters. Deterministic: the
// same text is written on every run.
const LINE =
  "I spent my Monday in a meeting about a meeting, and the only action item was scheduling another meeting.";

const OUT = "/output/entry.txt";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Validate before writing: 1-200 characters, a single line, not only
// whitespace, and no control characters or tabs (checked per character).
function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    fail(`line is ${line.length} characters; must be 1-200`);
  }
  if (line.trim().length === 0) {
    fail("line is only whitespace");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0)!;
    if (code < 0x20 || code === 0x7f) {
      fail(
        `line contains a control character (U+${code.toString(16).padStart(4, "0").toUpperCase()})`,
      );
    }
  }
}

validate(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read the file back and verify it is byte-identical to what was written.
const back = readFileSync(OUT, "utf8");
if (back !== LINE) {
  fail("read-back mismatch: /output/entry.txt differs from the written line");
}

console.log(`wrote ${LINE.length} characters to ${OUT}`);
