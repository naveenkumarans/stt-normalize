export interface BoostPhrase {
  phrase: string;
  weight: number;
}

export interface BuildOptions {
  /** Weight applied to plain string terms. Default 10. */
  defaultWeight?: number;
  /** Lower-case and trim phrases before dedupe. Default true. */
  caseFold?: boolean;
  /** Maximum phrases allowed in one config (many ASR engines cap this). Default 500. */
  maxPhrases?: number;
  /** Clamp weights into this inclusive range. Default [1, 20]. */
  weightRange?: [number, number];
}

const DEFAULTS: Required<BuildOptions> = {
  defaultWeight: 10,
  caseFold: true,
  maxPhrases: 500,
  weightRange: [1, 20],
};

function normalizePhrase(p: string, caseFold: boolean): string {
  const t = p.replace(/\s+/g, " ").trim();
  return caseFold ? t.toLowerCase() : t;
}

/**
 * Build a validated, deduplicated boost-phrase config from a domain vocabulary.
 * Accepts plain strings (assigned defaultWeight) or {phrase, weight} objects.
 * On duplicate phrases, the highest weight wins.
 */
export function buildBoostConfig(
  terms: Array<string | BoostPhrase>,
  opts: BuildOptions = {}
): BoostPhrase[] {
  const o = { ...DEFAULTS, ...opts };
  const [min, max] = o.weightRange;
  const map = new Map<string, number>();

  for (const t of terms) {
    const raw = typeof t === "string" ? { phrase: t, weight: o.defaultWeight } : t;
    const phrase = normalizePhrase(raw.phrase, o.caseFold);
    if (!phrase) continue;
    const weight = Math.min(max, Math.max(min, Math.round(raw.weight)));
    const existing = map.get(phrase);
    if (existing === undefined || weight > existing) map.set(phrase, weight);
  }

  const out = [...map.entries()].map(([phrase, weight]) => ({ phrase, weight }));
  if (out.length > o.maxPhrases) {
    throw new Error(
      `Boost config exceeds maxPhrases (${out.length} > ${o.maxPhrases}). ` +
      `Trim the vocabulary or raise maxPhrases.`
    );
  }
  return out.sort((a, b) => b.weight - a.weight || a.phrase.localeCompare(b.phrase));
}

/** Merge multiple boost sets (e.g., a golden set + client-specific overrides); highest weight wins. */
export function mergeBoostSets(...sets: BoostPhrase[][]): BoostPhrase[] {
  return buildBoostConfig(sets.flat());
}

/** Serialize to the flat JSON shape most ASR vendors accept. */
export function toJSON(config: BoostPhrase[]): string {
  return JSON.stringify({ phrases: config }, null, 2);
}
