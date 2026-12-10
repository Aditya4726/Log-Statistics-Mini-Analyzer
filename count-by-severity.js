const fs = require("node:fs");

const input = fs.readFileSync(0, "utf8");
const lines = input.split(/\r?\n/);
if (input.endsWith("\n")) lines.pop();

let infoCount = 0;
let warnCount = 0;
let errorCount = 0;

// Update the running totals before recording each line's result.
const results = lines.map((line) => {
  const match = line.trim().match(/^\S+\s+([A-Za-z]+)\s+.+$/);
  if (match) {
    if (match[1] === "INFO") infoCount += 1;
    if (match[1] === "WARN") warnCount += 1;
    if (match[1] === "ERROR") errorCount += 1;
  }

  return { infoCount, warnCount, errorCount };
});

console.log(JSON.stringify(results));
