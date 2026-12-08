import { writeFileSync, mkdirSync } from "node:fs";

// The office one-liner open. Gate: 1-280 chars, UTF-8.
// Squarely about working life; judged on humor, then originality.
const ENTRY =
  "My calendar is just a list of meetings about meetings, and the only thing that ever ships on time is the reply-all apology for the meeting that could have been an email.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {}
const text = ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n";
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
