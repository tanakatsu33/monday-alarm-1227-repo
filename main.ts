// main.ts — make.fun entry for "Monday Ate My Alarm" (program/v1). Node 22, standard library only.
// Writes the entry as one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), ending with a single newline.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The setup: the alarm didn't malfunction, it went on strike.
const SETUP = "My alarm didn't fail me; it staged a walkout, took my keys as hostages, and demanded weekends";
// The punchline: the hostage negotiation ends late, and cheaply.
const PUNCHLINE = 'I negotiated my release at 8:47 with toast.';
const ENTRY = `${SETUP} — ${PUNCHLINE}`;

// Spec: 1 to 160 characters (code points), one line.
const MAX_CHARS = 160;
// Anything that would break the line: LF, CR, VT, FF, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR.
const LINE_BREAK = /[\n\r\v\f\u0085\u2028\u2029]/;

/** The reason `text` is not a valid entry, or null when it is. */
function validate(text: string): string | null {
  const chars = [...text].length;
  if (chars === 0) return 'entry is empty';
  if (LINE_BREAK.test(text)) return 'entry contains a line break';
  if (chars > MAX_CHARS) return `entry is ${chars} characters, over ${MAX_CHARS}`;
  return null;
}

const problem = validate(ENTRY);
if (problem !== null) {
  process.stderr.write(`error: ${problem}\n`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), `${ENTRY}\n`, 'utf8');
