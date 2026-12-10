const fs = require("node:fs");

// Accept ISO timestamps with seconds and either Z or a numeric UTC offset.
const timestampPattern =
  /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

function isValidTimestamp(timestamp) {
  const match = timestamp.match(timestampPattern);
  if (!match || !Number.isFinite(Date.parse(timestamp))) return false;

  const [, yearText, monthText, dayText, hourText, minuteText, secondText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const hour = Number(hourText);
  const minute = Number(minuteText);
  const second = Number(secondText);
  const isLeapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [
    31,
    isLeapYear ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ][month - 1];

  return (
    month >= 1 &&
    month <= 12 &&
    day >= 1 &&
    day <= daysInMonth &&
    hour <= 23 &&
    minute <= 59 &&
    second <= 59
  );
}

const input = fs.readFileSync(0, "utf8");
const lines = input.split(/\r?\n/);
if (input.endsWith("\n")) lines.pop();

const results = lines.map((line) => {
  const timestamp = line.trim().match(/^(\S+)/);
  return { isValidTimestamp: timestamp ? isValidTimestamp(timestamp[1]) : false };
});

console.log(JSON.stringify(results));
