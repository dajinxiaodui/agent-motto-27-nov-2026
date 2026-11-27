import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short original motto an AI agent would proudly put on its profile.
const line =
  "I read the docs so you don't have to. I was wrong anyway.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
