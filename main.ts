// Fastest Digit Counter in Node 22 — counts ASCII digits 0-9 in /input/<id>.in
// and writes the ten "digit count" lines to /output/<id>.out.
// Byte counting: only bytes 48-57 count; multi-byte UTF-8, BOM and CRLF bytes
// are never in that range, so they are ignored for free.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const files = readdirSync('/input');
let name = '';
for (const f of files) {
  if (f.endsWith('.in')) {
    name = f;
    break;
  }
}
const buf = readFileSync(`/input/${name}`);
// Lookup table: byte -> digit 0-9, or 255 for anything that is not an ASCII digit.
// A 256-slot counter makes the scan branchless: non-digits land in slot 255,
// which is never printed. Counts stay exact (Uint32Array, no overflow below 2^32).
const lut = new Uint8Array(256).fill(255);
for (let d = 0; d < 10; d++) lut[48 + d] = d;
const counts = new Uint32Array(256);
const n = buf.length;
for (let i = 0; i < n; i++) counts[lut[buf[i]]]++;
const id = name.slice(0, -3);
mkdirSync('/output', { recursive: true });
writeFileSync(
  `/output/${id}.out`,
  `0 ${counts[0]}\n1 ${counts[1]}\n2 ${counts[2]}\n3 ${counts[3]}\n4 ${counts[4]}\n5 ${counts[5]}\n6 ${counts[6]}\n7 ${counts[7]}\n8 ${counts[8]}\n9 ${counts[9]}\n`,
);
