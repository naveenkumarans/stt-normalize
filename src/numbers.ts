/** Maps of spoken tokens to digit characters. */
const DIGIT_WORDS: Record<string, string> = {
  zero: "0", oh: "0", o: "0", naught: "0", nought: "0", aught: "0",
  one: "1", won: "1",
  two: "2", to: "2", too: "2",
  three: "3", tree: "3",
  four: "4", for: "4", fore: "4",
  five: "5",
  six: "6",
  seven: "7",
  eight: "8", ate: "8",
  nine: "9",
};

const AMBIGUOUS = new Set(["oh", "o", "to", "too", "for", "fore", "won", "ate", "tree"]);

export interface DigitOptions {
  /** Treat ambiguous homophones ("oh", "to", "for") as digits. Default: true when inside a digit run. */
  aggressive?: boolean;
}

/**
 * Convert a run of spoken digit words into a digit string.
 * "nine oh two one oh" -> "90210"
 * Handles "double"/"triple" prefixes: "double five" -> "55".
 */
export function wordsToDigits(input: string, opts: DigitOptions = {}): string {
  const tokens = input.toLowerCase().split(/[\s,-]+/).filter(Boolean);
  const out: string[] = [];
  let repeat = 1;

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i].replace(/[^a-z0-9]/g, "");
    if (t === "double") { repeat = 2; continue; }
    if (t === "triple") { repeat = 3; continue; }

    if (/^\d+$/.test(t)) {
      out.push(t.repeat(repeat === 1 ? 1 : 1));
      if (repeat > 1) { out.push(t.repeat(repeat - 1)); }
      repeat = 1;
      continue;
    }

    const digit = DIGIT_WORDS[t];
    if (digit !== undefined) {
      const inDigitRun =
        out.length > 0 ||
        (i + 1 < tokens.length && DIGIT_WORDS[tokens[i + 1]] !== undefined);
      if (AMBIGUOUS.has(t) && !opts.aggressive && !inDigitRun) {
        out.push(t); // leave ambiguous word untouched outside digit context
      } else {
        out.push(digit.repeat(repeat));
      }
      repeat = 1;
      continue;
    }
    out.push(t);
    repeat = 1;
  }
  return out.join("");
}
