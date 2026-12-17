import { mkdirSync, writeFileSync } from "node:fs";

// The judged artifact: source of a Node.js 22 program (stdlib only)
// that cleans a JSON array of records read from stdin.
const program = `// JSON cleanup: keep the first record per id, sort by numeric id.
// Node.js 22, standard library only. Input is always valid JSON.
const inputChunks = [];
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => inputChunks.push(chunk));
process.stdin.on("end", () => {
  const records = JSON.parse(inputChunks.join(""));
  // One pass: the first record seen for an id wins, later ones drop.
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) {
      firstById.set(record.id, record);
    }
  }
  const survivors = [...firstById.values()];
  // Compare ids directly instead of subtracting: the difference of
  // two safe integers can leave the safe range, a comparison cannot.
  survivors.sort((a, b) => (a.id > b.id) - (a.id < b.id));
  process.stdout.write(JSON.stringify(survivors) + "\\n");
});
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program, "utf8");
