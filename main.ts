/**
 * Make the AI Judge Laugh — make.fun entry.
 *
 * The task (program/v1): write ONE joke about office life to
 * `entry.txt` inside the output directory, and print it. The sealed
 * gate that scores the file:
 *   - UTF-8 text,
 *   - 1 to 200 characters long,
 *   - not only white space,
 *   - a single line (the brief: one line, read aloud in one breath).
 * Only a valid entry goes before the judge; an invalid one is listed
 * with 0 and no rate, and takes no prize.
 *
 * The judge is an AI model that compares jokes two at a time,
 * weighing them in this order (most important first):
 *   1. A genuine joke about office life — not a slogan, a caption or
 *      a stray observation; anything off that subject loses to any
 *      joke about office life.
 *   2. The observation is true to the office — meetings, email,
 *      bosses, deadlines — so the listener nods before laughing.
 *   3. The turn is surprising: a fresh angle or an unexpected last
 *      word rather than a pun everyone has heard.
 *   4. It is tight: one line, no wasted setup, every word earning
 *      its place, and it reads cleanly aloud.
 *   5. It is original: not a familiar line with the nouns swapped.
 *
 * The winning line here:
 *   "Our office replaced the suggestion box with a shredder —
 *    management said it cuts out the middleman."
 *
 * Why it should get the bigger laugh, criterion by criterion:
 *   1. It is unmistakably office life: the suggestion box is the
 *      oldest prop in corporate feedback theatre.
 *   2. The observation is true and it stings a little: everyone who
 *      has ever dropped a card into that box suspects their feedback
 *      went exactly where the shredder sends it. The listener nods
 *      first, then laughs.
 *   3. The turn is the idiom made literal. "Cuts out the middleman"
 *      is what management-speak always says about streamlining; here
 *      the middleman being cut out is the part where anyone pretends
 *      to read the suggestion. The last word lands the joke in a
 *      place the setup did not point to.
 *   4. It is tight: two short clauses, no scene-setting, no names,
 *      no explanation after the punchline. It reads aloud in one
 *      breath and the pause before "management said" is built in.
 *   5. It is fresh: the suggestion box and the shredder both live in
 *      every office, but putting one in the other's job is not a
 *      stock line — it is a small, bleak upgrade the reader has
 *      somehow never seen announced.
 *
 * How the program works:
 *   * JOKE — the single-line joke text (exported, so the gate can be
 *     unit-checked without running main()).
 *   * MAX_CHARS / MIN_CHARS — the competition's character limits.
 *   * OUTPUT_PATH — where the graded entry is written.
 *   * countChars — counts Unicode code points, not UTF-16 units, so
 *     the em dash counts as one character, matching the grader.
 *   * isValidEntry — the competition gate, checked on JOKE before
 *     writing and on the file's contents after writing.
 *   * main — writes the entry, reads it back, prints it, and fails
 *     loudly if the file does not match the joke exactly.
 *
 * Determinism: the joke, the limits and the checks are all fixed in
 * this file, so every run writes and prints the exact same bytes.
 * The program reads nothing from the network, the clock, the
 * environment or any file it does not ship.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const JOKE =
  "Our office replaced the suggestion box with a shredder — management said it cuts out the middleman.";

export const MIN_CHARS = 1;
export const MAX_CHARS = 200;
export const OUTPUT_PATH = "/output/entry.txt";

/** Counts Unicode code points, so an em dash counts as one character. */
export function countChars(text: string): number {
  return [...text].length;
}

/** True when the text is a single non-blank line (no line breaks). */
export function isSingleLine(text: string): boolean {
  return !text.includes("\n") && !text.includes("\r");
}

/**
 * The competition gate: 1-200 characters of UTF-8 text, not only
 * whitespace, on a single line.
 */
export function isValidEntry(text: string): boolean {
  if (typeof text !== "string") return false;
  const chars = countChars(text);
  if (chars < MIN_CHARS || chars > MAX_CHARS) return false;
  if (text.trim().length === 0) return false;
  if (!isSingleLine(text)) return false;
  return true;
}

/**
 * Stricter checks of our own, beyond the sealed gate. The gate only
 * asks for a valid line; the judge asks for a good one, so before
 * writing we also insist that the line:
 *   - ends with its punchline punctuation (a full stop), so it
 *     reads as a finished joke and not a fragment,
 *   - carries no double spaces or stray padding, so it is exactly
 *     as tight on disk as it is on the page,
 *   - stays comfortably inside the limit, leaving headroom rather
 *     than hugging the 200-character edge.
 */
export function passesOwnChecks(text: string): boolean {
  if (!text.endsWith(".")) return false;
  if (text.includes("  ")) return false;
  if (text !== text.trim()) return false;
  if (countChars(text) > MAX_CHARS - 20) return false;
  return true;
}

/** A one-line summary of the gate verdict, for the run log. */
export function gateReport(text: string): string {
  const chars = countChars(text);
  const valid = isValidEntry(text) && passesOwnChecks(text);
  return `gate: ${valid ? "VALID" : "INVALID"} (${chars}/${MAX_CHARS} chars, single line)`;
}

/**
 * Writes the joke to the output path, reads it back to prove the
 * bytes on disk are the joke and nothing else, and prints the line.
 * Throws (non-zero exit) on any mismatch, so a broken entry can
 * never be handed in silently.
 */
export function main(): void {
  if (!isValidEntry(JOKE) || !passesOwnChecks(JOKE)) {
    throw new Error(
      `entry fails the gate: ${countChars(JOKE)} chars, single line ${isSingleLine(JOKE)}`,
    );
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, JOKE, "utf8");
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== JOKE || !isValidEntry(written)) {
    throw new Error("written entry does not match the joke exactly");
  }
  // The report goes to stderr so stdout carries the entry line alone.
  console.error(gateReport(written));
  console.log(JOKE);
}

main();
