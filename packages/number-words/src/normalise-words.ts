const APOSTROPHES = /[‘’ʼ`´]/g;
const SPACES = /\s+/gu;
/** Older spellings of "ambin'ny" (dictionary: "ambin' ny"; Assimil: "amby ny"). */
const SPLIT_AMBINNY = /\bambin' ny\b|\bamby ny\b/g;
const AMBINNY = "ambin'ny";

/**
 * @internal Case, apostrophes, spacing and older spellings do not change the number.
 *
 * @param text - Words as typed.
 * @returns The words in one canonical spelling.
 */
export function normaliseWords(text: string): string {
  return text
    .toLowerCase()
    .replace(APOSTROPHES, "'")
    .replace(SPACES, ' ')
    .trim()
    .replace(SPLIT_AMBINNY, AMBINNY);
}
