import { mkdirSync, writeFileSync } from "node:fs";

// The pitch: one ice cube, served on a pizza straight from the oven.
// Hot meets cold and both lose — the cube melts into the cheese, yet
// somehow stays the coldest thing on your plate. One line, 150 chars.
const topping =
  "Try our new topping: one ice cube on a pizza straight from the oven — it melts into the cheese and is still, somehow, the coldest thing on your plate.";

// The gate allows 1 to 200 characters; refuse to write anything longer
// rather than silently shipping an entry the judge would score 0.
if (topping.length > 200 || topping.length < 1) {
  throw new Error(`entry is ${topping.length} characters, outside the 1-200 gate`);
}

// The program writes exactly that one line, deterministically: no clock,
// no randomness, no network, no reading of anything before the write.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, topping, "utf8");
