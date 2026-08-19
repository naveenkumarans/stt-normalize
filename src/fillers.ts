const FILLERS = [
  "um", "uh", "erm", "hmm", "like", "you know", "i mean",
  "basically", "actually", "kind of", "sort of",
];

/** Remove common disfluencies/filler words from an utterance. */
export function stripFillers(input: string): string {
  let out = " " + input.toLowerCase() + " ";
  for (const f of FILLERS) {
    out = out.replace(new RegExp("\\s" + f.replace(/ /g, "\\s") + "(?=[\\s,.!?])", "g"), " ");
  }
  return out.replace(/\s+/g, " ").trim();
}
