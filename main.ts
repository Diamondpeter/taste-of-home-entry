// Taste of Home: one dish, one trick, one line.
// The trick is the controlled scorch — party jollof gets its smoke
// from the bottom of the pot, not from any ingredient list.
import { mkdirSync, writeFileSync } from "node:fs";

const dish = "Mum's smoky party jollof";
const trick =
  "let the bottom catch till the whole pot smells of firewood, then fold those dark, toasted grains through";
const punchline = "we fight for the crispy bits she swears were an accident";

const line = `${dish}: ${trick} — ${punchline}.`;

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(`${line} (${line.length} chars)`);
