import { spellWholeNumber } from './cardinal-speller.ts';
import { DECIMAL_POINT, splitDecimalParts, stripLeadingZeros } from './exact-decimal.ts';
import {
  ORDINAL_FIRST,
  ORDINAL_PREFIX,
  ORDINAL_PREFIX_BEFORE_VOWEL,
  VOWELS,
} from './generated/word-tables.ts';
import { MalagasyIntlError } from './generated/error-codes.ts';
import { requireNumberSystem, type SpellOptions } from './number-system.ts';

const STARTS_WITH_VOWEL: ReadonlySet<string> = new Set(VOWELS);
const ONE = '1';

/** Rule 14: whole digits from 1 up; a point in text or decimals in a number are not ordinals. */
function ordinalDigits(value: unknown): string {
  if (typeof value === 'string' && value.includes(DECIMAL_POINT)) {
    throw new MalagasyIntlError(
      'INVALID_FORMAT',
      'spellOrdinal reads whole digits, with no point.',
    );
  }
  const [whole, decimals] = splitDecimalParts(value, 'spellOrdinal');
  if (decimals !== undefined) {
    throw new MalagasyIntlError('INVALID_TYPE', 'spellOrdinal expects a whole number.');
  }
  const significant = stripLeadingZeros(whole);
  if (significant === '') {
    throw new MalagasyIntlError('OUT_OF_RANGE', 'Ordinals start at 1 (voalohany).');
  }
  return significant;
}

/**
 * Writes the Malagasy ordinal of a whole number: `faha` before the cardinal words, `fah`
 * before a vowel, and `voalohany` for 1.
 *
 * @param value - A whole number from 1 to `Number.MAX_SAFE_INTEGER`, a `bigint`, or digit text
 *   such as `'1000000000000000000'`, read exactly.
 * @param options - Optional `system`: `standard` (default) or `traditional`.
 * @returns The ordinal: `3` → `'fahatelo'`.
 * @throws {@link MalagasyIntlError} `INVALID_TYPE` for a number with decimals, a value that is not a
 *   number or text, or unknown options; `INVALID_FORMAT` for text that is not digits;
 *   `OUT_OF_RANGE` below 1 or above `Number.MAX_SAFE_INTEGER`.
 *
 * @example
 * ```ts
 * spellOrdinal(1); // 'voalohany'
 * spellOrdinal(3); // 'fahatelo'
 * spellOrdinal(4); // 'fahefatra'
 * spellOrdinal(11); // "fahiraika ambin'ny folo"
 * spellOrdinal(1000); // 'faharivo'
 * ```
 */
export function spellOrdinal(value: number | string | bigint, options: SpellOptions = {}): string {
  const digits = ordinalDigits(value);
  const system = requireNumberSystem(options);
  if (digits === ONE) return ORDINAL_FIRST;
  const cardinal = spellWholeNumber(digits, system);
  const prefix = STARTS_WITH_VOWEL.has(cardinal.charAt(0))
    ? ORDINAL_PREFIX_BEFORE_VOWEL
    : ORDINAL_PREFIX;
  return `${prefix}${cardinal}`;
}
