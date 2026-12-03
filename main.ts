// Last Words at One Percent — the phone battery's final line at 1%.
// The program writes exactly one line of plain text to /output/entry.txt.
// Gate: UTF-8, 1-200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I've been at 1% for twenty minutes. I'm not dying — I'm just disappointed in you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
