import { DECIMAL_POINT, stripTrailingZeros } from './exact-decimal.ts';
import { MAX_READ_DIGITS, MAX_WORDS_LENGTH } from './generated/word-tables.ts';
import { failWith, type SafeParseResult } from './generated/error-codes.ts';
import { normaliseWords } from './normalise-words.ts';
import {
  readResultKind,
  toRequestedKind,
  type ParseResultKind,
  type ParsedValue,
  type ParseWordsOptions,
} from './parse-result.ts';
import { readWordCandidates } from './words-to-number.ts';
import { spellWholeAndDecimals } from './spell.ts';
import { SYSTEMS } from './number-system.ts';

/** Every exact value whose spelling is these words: one, none, or (rarely) more. */
function keepSpelledReadings(words: string): string[] {
  const { wholes, decimals } = readWordCandidates(words);
  const texts = wholes.flatMap((whole) =>
    (decimals ?? ['']).map((digits) => {
      const significant = stripTrailingZeros(digits);
      return significant === ''
        ? whole.toString()
        : `${whole.toString()}${DECIMAL_POINT}${significant}`;
    }),
  );
  return [...new Set(texts)].filter((text) => {
    const [whole = '', decimal] = text.split(DECIMAL_POINT);
    return SYSTEMS.some((system) => spellWholeAndDecimals(whole, decimal, system) === words);
  });
}

/** Rule 15: a whole part or decimals longer than this may be written the same for two numbers. */
function isReadable(text: string): boolean {
  return text.split(DECIMAL_POINT).every((part) => part.length <= MAX_READ_DIGITS);
}

function requireSingleReading(words: string): SafeParseResult<string> {
  const readings = keepSpelledReadings(words);
  const [only] = readings;
  if (only === undefined) {
    return failWith('INVALID_FORMAT', 'Expected Malagasy number words, as spell writes them.');
  }
  if (!readings.every(isReadable)) {
    return failWith(
      'OUT_OF_RANGE',
      `parseWords reads up to ${String(MAX_READ_DIGITS)} digits before and after faingo.`,
    );
  }
  return { success: true, data: only };
}

/**
 * Reads Malagasy number words without throwing.
 *
 * @param text - Words as {@link spell} writes them, in either system, in any case and spacing.
 * @param options - Optional `as`: `number` (default) or `text` for the exact digits.
 * @returns `{ success: true, data }` with the number or text, or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * const result = safeParseWords('roa arivo');
 * if (result.success) result.data; // 2000
 * ```
 */
export function safeParseWords(
  text: unknown,
  options: ParseWordsOptions = {},
): SafeParseResult<number | string> {
  if (typeof text !== 'string') return failWith('INVALID_TYPE', 'Expected the words as text.');
  const kind = readResultKind(options);
  if (!kind.success) return kind;
  if (text.length > MAX_WORDS_LENGTH) {
    return failWith('INVALID_FORMAT', `Words are at most ${String(MAX_WORDS_LENGTH)} characters.`);
  }
  const exact = requireSingleReading(normaliseWords(text));
  return exact.success ? toRequestedKind(exact.data, kind.data) : exact;
}

/**
 * Reads Malagasy number words back into a number: the exact inverse of {@link spell}.
 *
 * @param text - Words as {@link spell} writes them, in either system. Case, spacing, curly
 *   apostrophes and the older `ambin' ny` and `amby ny` do not matter.
 * @param options - Optional `as`: `number` (default) or `text` for the exact decimal digits.
 * @returns The number, or its digits as text with `{ as: 'text' }`.
 * @throws {@link MalagasyIntlError} `INVALID_TYPE` for non-strings or bad options, `INVALID_FORMAT` for
 *   anything spell does not write, `OUT_OF_RANGE` above 15 digits, `PRECISION_LOSS` when a number cannot hold the value exactly.
 *
 * @example
 * ```ts
 * parseWords('valo amby efapolo amby telonjato'); // 348
 * parseWords("telo faingo efatra ambin'ny folo"); // 3.14
 * parseWords('telo safatsiroa'); // 30000000
 * parseWords('iray lavitrisa lavitrisa', { as: 'text' }); // '1000000000000000000'
 * ```
 */
export function parseWords<Kind extends ParseResultKind = 'number'>(
  text: string,
  options: { readonly as?: Kind } = {},
): ParsedValue<Kind> {
  const result = safeParseWords(text, options);
  if (!result.success) throw result.error;
  return result.data as ParsedValue<Kind>;
}

/**
 * Reads Malagasy number words, or gives `undefined` instead of throwing.
 *
 * @param text - Words as {@link spell} writes them.
 * @param options - Optional `as`: `number` (default) or `text`.
 * @returns The value, or `undefined` when {@link parseWords} would throw.
 *
 * @example
 * ```ts
 * tryParseWords('roa arivo'); // 2000
 * tryParseWords('roa sy arivo sy'); // undefined
 * ```
 */
export function tryParseWords(
  text: unknown,
  options: ParseWordsOptions = {},
): number | string | undefined {
  const result = safeParseWords(text, options);
  return result.success ? result.data : undefined;
}
