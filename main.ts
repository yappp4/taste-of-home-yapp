// SPDX-License-Identifier: MIT
// Taste of Home: One Line, One Trick — writes one home recipe line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "Buttered roast potatoes, shatter-crisp and steaming at 220°C: shake the parboiled chunks 10 hard seconds in the dry pot before the fat — the rattle Grandad called the dinner bell.";

void here;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", { mode: 0o644 });
console.log(line);
