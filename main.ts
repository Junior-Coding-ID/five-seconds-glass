import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ANSWER =
  "You left lukewarm tap water in my drinking glass, so I sent it back to the kitchen.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_OUTPUT || "/output";

if (ANSWER.length < 1 || ANSWER.length > 200) {
  throw new Error(`Answer must be 1-200 characters, got ${ANSWER.length}`);
}
if (Buffer.byteLength(ANSWER, "utf8") < 1 || Buffer.byteLength(ANSWER, "utf8") > 200) {
  throw new Error("Answer must be 1-200 UTF-8 bytes");
}
if (ANSWER !== ANSWER.trim()) {
  throw new Error("Answer must not have leading or trailing whitespace");
}
if (ANSWER.trim().length === 0) {
  throw new Error("Answer must not be only whitespace");
}
if (ANSWER.includes("\n") || ANSWER.includes("\r")) {
  throw new Error("Answer must be a single line");
}
const sentenceEnds = (ANSWER.match(/[.!?]/g) ?? []).length;
if (sentenceEnds !== 1 || !ANSWER.endsWith(".")) {
  throw new Error("Answer must be exactly one sentence");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ANSWER, "utf8");

const written = readFileSync(join(outputDir, "entry.txt"));
if (!written.equals(Buffer.from(ANSWER, "utf8"))) {
  throw new Error("Verification failed: written bytes differ from answer");
}
console.log(`Wrote ${written.length} bytes to ${join(outputDir, "entry.txt")}`);
