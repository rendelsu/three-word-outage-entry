import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

// The whole entry: a three-word outage alert, then the reason in
// parentheses. The backups turned out to be pictures of backups,
// so restoring production is now an art-history problem.
const alert = "Backups Were Screenshots";
const reason = "restore is now art history";
const text = alert + " (" + reason + ")";

const alertWords = alert.trim().split(/\s+/).length;
if (alertWords !== 3) {
  throw new Error("alert must be exactly three words, got " + alertWords);
}
if (text.length < 1 || text.length > 140) {
  throw new Error("entry must be 1 to 140 characters, got " + text.length);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });

const outputFile = join(outputDir, "entry.txt");
const payload = text + "\n";
writeFileSync(outputFile, payload, "utf8");

if (readFileSync(outputFile, "utf8") !== payload) {
  throw new Error("entry.txt read-back mismatch");
}

console.log(text);
console.log("characters=" + text.length + " alertWords=" + alertWords);
