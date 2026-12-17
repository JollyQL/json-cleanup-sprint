// Writes the entered program text to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const program = `// JSON cleanup: keep the first record for each id, then sort by id.
//
// Reads a JSON array of objects from stdin and writes the cleaned array
// to stdout. Later duplicates are dropped whole, so the surviving
// record keeps every field exactly as it first appeared.
import { readFileSync } from 'node:fs';

const records = JSON.parse(readFileSync(0, 'utf8'));

// One pass: index the first record seen for each id. A Map never
// overwrites an existing key here, so the first record wins and a
// duplicate carrying different data cannot replace it.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Numeric comparison, so negative and large safe-integer ids order by
// value, not as strings. An empty input yields an empty array.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

process.stdout.write(JSON.stringify(cleaned));
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', program);
