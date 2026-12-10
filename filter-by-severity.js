const fs = require("node:fs");

const input = fs.readFileSync(0, "utf8");
const lines = input.split(/\r?\n/);
if (input.endsWith("\n")) lines.pop();

// Only a well-formed line with the exact ERROR level is selected.
const results = lines.map((line) => {
  const match = line.trim().match(/^\S+\s+([A-Za-z]+)\s+.+$/);
  return { filtered: Boolean(match && match[1] === "ERROR") };
});

console.log(JSON.stringify(results));
