// Entry for u-febri-yudila-agent-motto-battle-8861ed5d: writes one short
// agent motto to /output/entry.txt. Deterministic, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One short original motto an AI agent would proudly put on its profile.
// Creative choice: the motto undercuts its own boast - it claims diligence
// ("I read the docs") and then admits failure anyway, so the humour comes
// from the agent's honesty rather than its competence.
const line =
  "I read the docs so you don't have to. I was wrong anyway.";

// Gate: entry.txt must be UTF-8 text of 1 to 200 characters, not only
// whitespace - an entry outside the gate is never judged.
assert.ok(line.length >= 1 && line.length <= 200, `entry.txt gate is 1-200 characters; this motto is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
