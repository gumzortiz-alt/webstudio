// Run before a client site goes live: fails while any placeholder is left.
import { readFileSync } from "node:fs";

const lines = readFileSync("src/config/site.config.ts", "utf8").split("\n");
const left = lines.flatMap((text, i) =>
  text.includes("[TO CONFIRM") || /noindex:\s*true/.test(text) || text.includes("example.com")
    ? [`  line ${i + 1}: ${text.trim()}`]
    : [],
);
if (left.length) {
  console.error(`Not ready to launch (${left.length}):\n${left.join("\n")}`);
  process.exit(1);
}
console.log("Ready to launch.");
