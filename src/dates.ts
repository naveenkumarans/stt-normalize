const MONTHS: Record<string, number> = {
  january: 1, february: 2, march: 3, april: 4, may: 5, june: 6,
  july: 7, august: 8, september: 9, october: 10, november: 11, december: 12,
};

const ORDINALS: Record<string, number> = {
  first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7,
  eighth: 8, ninth: 9, tenth: 10, eleventh: 11, twelfth: 12, thirteenth: 13,
  fourteenth: 14, fifteenth: 15, sixteenth: 16, seventeenth: 17, eighteenth: 18,
  nineteenth: 19, twentieth: 20, thirtieth: 30,
};

/**
 * Parse simple spoken dates like "march fifth" / "the fifth of march" / "march 5".
 * Returns { month, day } or null. Year handling is intentionally left to the caller.
 */
export function parseSpokenDate(input: string): { month: number; day: number } | null {
  const t = input.toLowerCase().replace(/[.,]/g, " ").replace(/\s+/g, " ").trim();
  const tokens = t.split(" ");
  let month: number | null = null;
  let day: number | null = null;

  for (const tok of tokens) {
    if (MONTHS[tok] !== undefined) month = MONTHS[tok];
    else if (/^\d{1,2}(st|nd|rd|th)?$/.test(tok)) day = parseInt(tok, 10);
    else if (ORDINALS[tok] !== undefined) day = ORDINALS[tok];
    else if (tok.startsWith("twenty") && ORDINALS[tok.replace("twenty", "")] !== undefined)
      day = 20 + ORDINALS[tok.replace("twenty", "")];
  }
  if (month && day && day >= 1 && day <= 31) return { month, day };
  return null;
}
