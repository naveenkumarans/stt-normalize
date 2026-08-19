import { wordsToDigits } from "./numbers";

/**
 * Normalize a spoken US ZIP code.
 * "oh seven six three oh" -> "07630"
 * Aggressively maps "oh"/"naught" variants since ZIP context is digits-only.
 */
export function normalizeZip(input: string): string {
  const digits = wordsToDigits(input, { aggressive: true }).replace(/\D/g, "");
  return digits.slice(0, 5);
}

export function isValidZip(zip: string): boolean {
  return /^\d{5}$/.test(zip);
}
