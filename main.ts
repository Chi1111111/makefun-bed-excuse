// Testimony from the mattress, under oath and under a duvet.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const bedSpeaks =
  "I did not trap you; I simply warmed the exact shape of your regrets, tucked the blanket around your ambitions, and whispered that the floor outside is emotionally unavailable.";

const MAX_CHARS = 280;
const room = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(room, { recursive: true });
const bedsideNote = join(room, "entry.txt");
await writeFile(bedsideNote, bedSpeaks.concat("\n"), "utf8");

const morningRead = (await readFile(bedsideNote, "utf8")).trimEnd();
const checks = [
  morningRead === bedSpeaks,
  morningRead.length <= MAX_CHARS,
  !morningRead.includes("\n"),
  morningRead.startsWith("I did not trap you"),
];
if (checks.some((ok) => !ok)) throw new Error("The bed's story failed verification.");

console.log(morningRead);
console.log(`One line, ${morningRead.length} characters, no escape attempted.`);
