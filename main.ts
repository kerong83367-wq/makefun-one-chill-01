// One line, one chill, written to /output/entry.txt.
// Node 22, standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. The file is byte-identical on every run.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Somewhere right now, someone is falling asleep to the sound of rain, and for once, nothing needs fixing.';

// The competition gate for this entry: at most 200 characters.
const LIMIT = 200;

if (LINE.length > LIMIT) {
  console.error(`entry is ${LINE.length} characters, over the ${LIMIT} limit`);
  process.exit(1);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
// No trailing newline: the file is exactly the line, nothing more.
