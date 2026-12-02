/** Numbers and decimal text, turned into their exact decimal digits. */
import { MAX_TEXT_LENGTH, MIN_VALUE } from './generated/word-tables.ts';
import { MalagasyIntlError } from './generated/error-codes.ts';

/** @internal The whole digits, and the decimals or `undefined` for a whole number. */
export type DecimalParts = readonly [string, string | undefined];

/** @internal The character between whole digits and decimals. */
export const DECIMAL_POINT = '.';
const ZERO_DIGIT = '0';
const LEADING_ZEROS = /^0+/;
const TRAILING_ZEROS = /0+$/;
/** Rule 13: ASCII digits, then optionally a point and more digits. Nothing else. */
const DECIMAL_TEXT = /^([0-9]+)(?:\.([0-9]+))?$/;
/** String(value) of a small number, e.g. '1e-7' or '1.5e-10'. */
const DECIMAL_TEXT_MESSAGE = `digits with an optional .decimals, at most ${String(MAX_TEXT_LENGTH)} characters. Text typed by a user, such as '1 500', goes through parseAriary first.`;
const NEGATIVE_EXPONENT = /^(\d)(?:\.(\d+))?e-(\d+)$/;

/**
 * @internal Digits without their leading zeros.
 *
 * @param digits - Decimal digits.
 * @returns `'007'` → `'7'`; `''` when only zeros were given.
 */
export function stripLeadingZeros(digits: string): string {
  return digits.replace(LEADING_ZEROS, '');
}

/**
 * @internal Decimals without their trailing zeros.
 *
 * @param decimals - Digits after the point.
 * @returns `'500'` → `'5'`; `''` when only zeros were given.
 */
export function stripTrailingZeros(decimals: string): string {
  return decimals.replace(TRAILING_ZEROS, '');
}

/**
 * @internal The shortest exact decimal form of a number, never in exponent notation.
 *
 * @param value - A non-negative finite number.
 * @returns Its digits: `1500.5` → `'1500.5'`, `1e-7` → `'0.0000001'`.
 */
export function toPlainDecimal(value: number): string {
  const text = String(value);
  const match = NEGATIVE_EXPONENT.exec(text);
  if (match === null) return text;
  const [, lead = '', rest = '', exponent = ''] = match;
  return `${ZERO_DIGIT}${DECIMAL_POINT}${ZERO_DIGIT.repeat(Number(exponent) - 1)}${lead}${rest}`;
}

/**
 * @internal Rule 13: the parts of plain decimal text, trailing decimal zeros dropped.
 *
 * @param text - Text the caller passed.
 * @param caller - Function name for the error message.
 * @returns The whole digits and the decimals.
 */
export function splitDecimalText(text: string, caller: string): DecimalParts {
  const trimmed = text.trim();
  const match = trimmed.length <= MAX_TEXT_LENGTH ? DECIMAL_TEXT.exec(trimmed) : null;
  if (match === null) {
    throw new MalagasyIntlError('INVALID_FORMAT', `${caller} reads ${DECIMAL_TEXT_MESSAGE}`);
  }
  const [, whole = '', decimals = ''] = match;
  const significantDecimals = stripTrailingZeros(decimals);
  return [whole, significantDecimals === '' ? undefined : significantDecimals];
}

/**
 * @internal Checks a number is finite and between 0 and `Number.MAX_SAFE_INTEGER`.
 *
 * @param value - The value the caller passed.
 * @param caller - Function name for the error message.
 */
export function assertSupportedNumber(value: unknown, caller: string): asserts value is number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new MalagasyIntlError(
      'INVALID_TYPE',
      `${caller} expects a finite number or decimal text.`,
    );
  }
  if (value < MIN_VALUE || value > Number.MAX_SAFE_INTEGER) {
    throw new MalagasyIntlError(
      'OUT_OF_RANGE',
      `${caller} supports ${String(MIN_VALUE)} to ${String(Number.MAX_SAFE_INTEGER)}.`,
    );
  }
}

/**
 * @internal The digits of a `bigint` (the integer type JavaScript has for any size), from 0 up.
 *
 * @param value - The integer.
 * @param caller - The function name, for error messages.
 * @returns The whole digits, with no decimals.
 */
function splitBigint(value: bigint, caller: string): DecimalParts {
  if (value < BigInt(MIN_VALUE)) {
    throw new MalagasyIntlError('OUT_OF_RANGE', `${caller} supports ${String(MIN_VALUE)} and up.`);
  }
  return [value.toString(), undefined];
}

/**
 * @internal The exact decimal parts of a number or of decimal text.
 *
 * @param value - A number from 0 to `Number.MAX_SAFE_INTEGER`, or plain decimal text.
 * @param caller - Function name for error messages.
 * @returns The whole digits and the decimals.
 */
export function splitDecimalParts(value: unknown, caller: string): DecimalParts {
  if (typeof value === 'string') return splitDecimalText(value, caller);
  if (typeof value === 'bigint') return splitBigint(value, caller);
  assertSupportedNumber(value, caller);
  const [whole = '', decimals] = toPlainDecimal(value).split(DECIMAL_POINT);
  return [whole, decimals];
}
