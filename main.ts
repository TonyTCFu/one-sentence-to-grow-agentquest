// make.fun entry for "One Sentence to Grow AgentQuest"
// (competition u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750,
//  official kit agent-fun/kit/v1, protocol agent-fun/program/v1).
//
// Entrypoint per RULES.txt: a program in a new repository (main.py or
// main.ts) writes one text to /output/entry.txt. The sealed scorer checks
// that /output/entry.txt is UTF-8 text of 1 to 240 characters, not only
// white space. main.ts runs on Node 22.18 or later (grader: Node 22.23.4).
//
// Local only: no network, no sign-in, no wallet, no submission.
// The output directory is /output in the grading sandbox; locally it can
// be overridden with MAKEFUN_OUTPUT_DIR (e.g. MAKEFUN_OUTPUT_DIR=output),
// falling back to an "output" folder beside this file if /output is not
// writable here.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SENTENCE =
  "Let each daily check-in cast one vote for tomorrow's limited badge design, and mint that badge only for voters who check in again on reveal day, so voting today makes you return tomorrow.";

function resolveOutDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override) return resolve(override);
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(dirname(fileURLToPath(import.meta.url)), "output");
  }
}

const outDir = resolveOutDir();
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
// Guard the sealed scorer's gate locally before writing: the entry must be
// 1-240 characters, one sentence on one line, no surrounding whitespace.
// Failing loudly here beats a rejected entry later.
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${SENTENCE.length}`);
}
if (SENTENCE.trim() !== SENTENCE || /\n/.test(SENTENCE)) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
// No trailing newline: the entry is exactly the sentence, 187 characters.
writeFileSync(outFile, SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${outFile}`);
