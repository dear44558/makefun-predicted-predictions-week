// Lantern Odds sandbox entrypoint for predicted-predictions-week-01.
// The grader runs this offline with no secrets and no network. Its only job
// is to hand the bind-by-receipt file to the scorer: copy PREDICTED.json from
// the repository root into /output. Live trading happens outside the sandbox
// in node/bot.mjs, on the entrant's own machine, during the race window.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(repoDir, "PREDICTED.json");
const target = join(outDir, "PREDICTED.json");

if (!existsSync(source)) {
  console.error(`missing bind file: ${source}`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`wrote ${target}`);
