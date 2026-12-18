// Copy the quote manifest where the daily grader looks for it.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(targetDir, { recursive: true });
copyFileSync(join(sourceDir, "POSTS.json"), join(targetDir, "POSTS.json"));
console.log(`Quote manifest copied into ${targetDir}.`);
