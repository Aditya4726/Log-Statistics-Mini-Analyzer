const fs = require("node:fs");

const input = fs.readFileSync(0, "utf8");
const lines = input.split(/\r?\n/);
if (input.endsWith("\n")) lines.pop();

const errorCounts = new Map();
const repeatedErrors = new Set();

// Keep repeated messages unique while preserving their first repeated order.
const results = lines.map((line) => {
  const match = line.trim().match(/^\S+\s+ERROR\s+(.+)$/);
  if (match) {
    const message = match[1];
    const count = (errorCounts.get(message) || 0) + 1;
    errorCounts.set(message, count);
    if (count > 1) repeatedErrors.add(message);
  }

  return { repeatedErrors: [...repeatedErrors] };
});

console.log(JSON.stringify(results));
