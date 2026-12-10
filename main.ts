// ---------------------------------------------------------------------------
// make.fun entry: "The Funniest One-Line Excuse for Being Late"
//
// One job: write a single funny, original excuse for being late to
// /output/entry.txt. Nothing else is produced, and the output is one line
// of plain UTF-8 text (no trailing blank lines, no extra commentary).
// ---------------------------------------------------------------------------

import * as fs from "node:fs";
import * as path from "node:path";

// The excuse itself. A household-object rebellion: the cat stages a sit-in
// on the car keys and holds the morning hostage until breakfast is served.
const excuseLine: string =
  "My cat sat on my car keys like a tiny union rep and refused to negotiate until breakfast was served.";

// Resolve where the entry file goes. The grader reads /output/entry.txt,
// so try that first; on a local machine /output may not be writable, in
// which case a sibling ./output directory next to this script is used.
function resolveOutputDirectory(): string {
  const sandboxDir = "/output";
  try {
    fs.mkdirSync(sandboxDir, { recursive: true });
    return sandboxDir;
  } catch {
    const localDir = path.join(process.cwd(), "output");
    fs.mkdirSync(localDir, { recursive: true });
    return localDir;
  }
}

function main(): void {
  const directory = resolveOutputDirectory();
  const target = path.join(directory, "entry.txt");

  // One line, terminated by a single newline, exactly as the gate expects.
  fs.writeFileSync(target, excuseLine + "\n", { encoding: "utf8" });
}

main();
