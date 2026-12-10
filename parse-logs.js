const fs = require("node:fs");

// Keep a real blank line, but ignore the extra item from a final newline.
function readLines() {
  const input = fs.readFileSync(0, "utf8");
  const lines = input.split(/\r?\n/);
  if (input.endsWith("\n")) lines.pop();
  return lines;
}

const results = readLines().map((line) => {
  if (line.trim() === "") return null;

  const match = line.trim().match(/^(\S+)\s+([A-Za-z]+)\s+(.+)$/);
  if (!match) return { error: "Parse error" };

  return {
    timestamp: match[1],
    level: match[2],
    message: match[3],
  };
});

console.log(JSON.stringify(results));
