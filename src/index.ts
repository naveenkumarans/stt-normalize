export { wordsToDigits } from "./numbers";
export { normalizePhone, isValidPhone } from "./phone";
export { normalizeZip, isValidZip } from "./zip";
export { stripFillers } from "./fillers";
export { parseSpokenDate } from "./dates";

import { stripFillers } from "./fillers";
import { wordsToDigits } from "./numbers";

export function normalize(input: string): string {
  return wordsToDigits(stripFillers(input));
}
