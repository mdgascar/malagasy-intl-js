/**
 * Reading an ordinal back (rule 16): the exact inverse of `spellOrdinal`, in either system.
 */
import {
  ORDINAL_FIRST,
  ORDINAL_PREFIX,
  ORDINAL_PREFIX_BEFORE_VOWEL,
} from './generated/word-tables.ts';
import { MalagasyIntlError, type SafeParseResult } from './generated/error-codes.ts';
import { SYSTEMS } from './number-system.ts';
import { spellOrdinal } from './ordinal.ts';
import {
  normaliseWords,
  readResultKind,
  safeParseWords,
  toExactNumber,
  type ParseResultKind,
  type ParseWordsOptions,
  type ParsedValue,
} from './parse.ts';

const ONE_DIGIT = '1';
const DECIMAL_POINT = '.';
const ZERO_DIGITS = /^0+$/;
const ORDINAL_PREFIXES = [ORDINAL_PREFIX, ORDINAL_PREFIX_BEFORE_VOWEL] as const;
const NOT_AN_ORDINAL = 'Expected an ordinal such as fahatelo, as spellOrdinal writes it.';

function failWith(
  message: string,
  code: 'INVALID_TYPE' | 'INVALID_FORMAT',
): SafeParseResult<never> {
  return { success: false, error: new MalagasyIntlError(code, message) };
}

/** Whether `spellOrdinal` writes these digits as exactly this text, in some system. */
function isWrittenAs(digits: string, text: string): boolean {
  return SYSTEMS.some((system) => spellOrdinal(digits, { system }) === text);
}

/** The digits of the ordinal a text spells, or `undefined` when it spells none. */
function ordinalDigitsOf(text: string): string | undefined {
  if (text === ORDINAL_FIRST) return ONE_DIGIT;
  for (const prefix of ORDINAL_PREFIXES) {
    if (!text.startsWith(prefix)) continue;
    const read = safeParseWords(text.slice(prefix.length), { as: 'text' });
    const isWhole = read.success && !String(read.data).includes(DECIMAL_POINT);
    if (isWhole && !ZERO_DIGITS.test(String(read.data)) && isWrittenAs(String(read.data), text)) {
      return String(read.data);
    }
  }
  return undefined;
}

/**
 * Reads an ordinal such as `fahatelo` without throwing.
 *
 * @param text - An ordinal as {@link spellOrdinal} writes it, in either system, in any case and
 *   spacing.
 * @param options - Optional `as`: `number` (default) or `text` for the exact digits.
 * @returns `{ success: true, data }` with the number or text, or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * const result = safeParseOrdinal('fahatelo');
 * if (result.success) result.data; // 3
 * ```
 */
export function safeParseOrdinal(
  text: unknown,
  options: ParseWordsOptions = {},
): SafeParseResult<number | string> {
  if (typeof text !== 'string') return failWith('Expected the ordinal as text.', 'INVALID_TYPE');
  const kind = readResultKind(options);
  if (kind === undefined) return failWith("as is 'number' or 'text'.", 'INVALID_TYPE');
  const digits = ordinalDigitsOf(normaliseWords(text));
  if (digits === undefined) return failWith(NOT_AN_ORDINAL, 'INVALID_FORMAT');
  return kind === 'text' ? { success: true, data: digits } : toExactNumber(digits);
}

/**
 * Reads an ordinal back into a number: the exact inverse of {@link spellOrdinal}.
 *
 * @param text - An ordinal as {@link spellOrdinal} writes it, in either system. Case and spacing
 *   do not matter.
 * @param options - Optional `as`: `number` (default) or `text` for the exact digits.
 * @returns The number, or its digits as text with `{ as: 'text' }`.
 * @throws {@link MalagasyIntlError} `INVALID_TYPE` for non-strings or bad options,
 *   `INVALID_FORMAT` for anything spellOrdinal does not write, `PRECISION_LOSS` when a number
 *   cannot hold the value exactly.
 *
 * @example
 * ```ts
 * parseOrdinal('fahatelo'); // 3
 * parseOrdinal('voalohany'); // 1
 * parseOrdinal('fahiraika amby roapolo'); // 21
 * ```
 */
export function parseOrdinal<Kind extends ParseResultKind = 'number'>(
  text: string,
  options: { readonly as?: Kind } = {},
): ParsedValue<Kind> {
  const result = safeParseOrdinal(text, options);
  if (!result.success) throw result.error;
  return result.data as ParsedValue<Kind>;
}

/**
 * Reads an ordinal, or gives `undefined` instead of throwing.
 *
 * @param text - An ordinal as {@link spellOrdinal} writes it.
 * @param options - Optional `as`: `number` (default) or `text`.
 * @returns The value, or `undefined` when {@link parseOrdinal} would throw.
 *
 * @example
 * ```ts
 * tryParseOrdinal('fahatelo'); // 3
 * tryParseOrdinal('telo'); // undefined
 * ```
 */
export function tryParseOrdinal(
  text: unknown,
  options: ParseWordsOptions = {},
): number | string | undefined {
  const result = safeParseOrdinal(text, options);
  return result.success ? result.data : undefined;
}
