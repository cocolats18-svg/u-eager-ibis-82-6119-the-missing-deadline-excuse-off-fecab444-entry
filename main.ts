import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line — revised from the draft above.
const LINE =
  "I missed the deadline because I kept refactoring my excuse generator until it shipped a flawless apology instead of the feature.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
