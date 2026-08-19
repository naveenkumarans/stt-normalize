import { wordsToDigits } from "./numbers";

/**
 * Normalize a spoken phone number into digits.
 * "eight eight two five four eight double six one two" -> "8825486612"
 * Strips connective words commonly heard in IVR phone capture.
 */
export function normalizePhone(input: string): string {
  const cleaned = input
    .toLowerCase()
    .replace(/\b(my|number|is|it's|its|the|phone|mobile|cell)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const digits = wordsToDigits(cleaned, { aggressive: true }).replace(/\D/g, "");
  return digits;
}

/** True if the normalized value is a plausible 10-digit (or country-coded) phone number. */
export function isValidPhone(digits: string): boolean {
  return /^\d{10}$/.test(digits) || /^\d{11,13}$/.test(digits);
}
