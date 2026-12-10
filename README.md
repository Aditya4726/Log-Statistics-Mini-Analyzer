# Log Statistics Mini Analyzer

A small Node.js project that reads one log line per input line and prints a JSON
array containing one result for each line. It uses plain JavaScript and Node.js
built-in modules only.

Log lines use this format:

```text
<ISO timestamp> <LEVEL> <message>
```

## Features

- Parse log entries and identify malformed lines.
- Validate ISO timestamps, including impossible calendar dates.
- Flag ERROR entries, count INFO/WARN/ERROR entries cumulatively, and track
  repeated ERROR messages.
- Preserve empty lines as entries in each script's output.

## Run the scripts

Run any script by piping in the sample log:

```sh
node parse-logs.js < sample.log
node validate-timestamps.js < sample.log
node filter-by-severity.js < sample.log
node count-by-severity.js < sample.log
node detect-repeated-errors.js < sample.log
```

Each command prints a JSON array to standard output. For example, the parser
returns an object with `timestamp`, `level`, and `message` for a valid line,
`null` for an empty line, or `{"error":"Parse error"}` for a malformed line.
# Log-Statistics-Mini-Analyzer
