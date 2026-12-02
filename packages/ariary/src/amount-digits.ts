/**
 * Amounts at the public boundary: a number, or decimal text read exactly. Both become the
 * amount's exact decimal digits, so nothing below ever rounds.
 */
import { MAX_TEXT_LENGTH, MIN_AMOUNT } from './generated/currency-format.ts';
import { MalagasyIntlError, failWith, type SafeParseResult } from './generated/error-codes.ts';
import { canonicalDigits, toPlainDecimal } from './exact-decimal.ts';

/** @internal The spec sets no maximum: number amounts stop where a number stops being exact. */
export const MAX_AMOUNT = Number.MAX_SAFE_INTEGER;

/**
 * What the functions that compute or read an amount give back: a `number` (default), or the
 * exact decimal `text`, of any size.
 *
 * @example
 * ```ts
 * const exact: AmountResultKind = 'text';
 * ```
 */
export type AmountResultKind = 'number' | 'text';

/**
 * Options for the functions that give back an amount.
 *
 * @example
 * ```ts
 * const options: AmountResultOptions = { as: 'text' };
 * ```
 */
export interface AmountResultOptions {
  /** `number` (default), or `text` for the exact decimal digits. */
  readonly as?: AmountResultKind;
}

/**
 * The value an amount function gives back for an {@link AmountResultKind}: `string` for `text`,
 * otherwise `number`.
 *
 * @example
 * ```ts
 * const digits: AmountValue<'text'> = '1500.5';
 * ```
 */
export type AmountValue<Kind extends AmountResultKind> = Kind extends 'text' ? string : number;

const RESULT_KINDS: ReadonlySet<unknown> = new Set<AmountResultKind>(['number', 'text']);
/** Words rule 13: ASCII digits, then optionally a point and more digits. Nothing else. */
const DECIMAL_TEXT = /^[0-9]+(?:\.[0-9]+)?$/;
const MINUS = '-';
const DEFAULT_KIND: AmountResultKind = 'number';
const BAD_AS_OPTION = "as is 'number' or 'text'.";
const OUT_OF_RANGE_MESSAGE = `Amounts go from ${String(MIN_AMOUNT)} to ${String(MAX_AMOUNT)}.`;
const INVALID_TEXT_MESSAGE = `Amount text is digits with an optional .decimals, at most ${String(MAX_TEXT_LENGTH)} characters. Text typed by a user, such as '1 500' or '1,5', goes through parseAriary first.`;
const INVALID_VALUE_MESSAGE = 'Amounts are finite numbers or decimal text.';
const ZERO_DIGITS = /^0(?:\.0+)?$/;

/**
 * @internal Throws OUT_OF_RANGE for a number below 0 or above {@link MAX_AMOUNT}.
 *
 * @param value - A finite number.
 */
export function assertInRange(value: number): void {
  if (value < MIN_AMOUNT || value > MAX_AMOUNT) {
    throw new MalagasyIntlError('OUT_OF_RANGE', OUT_OF_RANGE_MESSAGE);
  }
}

/**
 * @internal An amount's exact decimal digits, validated at the public boundary.
 *
 * @param value - A number from 0 to `Number.MAX_SAFE_INTEGER`, or plain decimal text.
 * @returns Canonical decimal text: `1500.50` → `'1500.5'`.
 */
export function parseAmountDigits(value: unknown): string {
  if (typeof value === 'bigint') return parseAmountDigits(bigintToAmountText(value));
  if (typeof value === 'string') {
    const text = value.trim();
    if (text.length > MAX_TEXT_LENGTH || !DECIMAL_TEXT.test(text)) {
      throw new MalagasyIntlError('INVALID_FORMAT', INVALID_TEXT_MESSAGE);
    }
    return canonicalDigits(text);
  }
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new MalagasyIntlError('INVALID_TYPE', INVALID_VALUE_MESSAGE);
  }
  assertInRange(value);
  return toPlainDecimal(value);
}

/**
 * A whole amount of the integer type JavaScript has for any size, as exact decimal text.
 * Amounts stay from 0 where only words and francs are concerned (rules 5 and 6).
 *
 * @param value - A `bigint` amount.
 * @returns Its decimal digits.
 */
function bigintToAmountText(value: bigint): string {
  if (value < BigInt(MIN_AMOUNT)) {
    throw new MalagasyIntlError('OUT_OF_RANGE', OUT_OF_RANGE_MESSAGE);
  }
  return value.toString();
}

interface SignedInput {
  readonly isNegative: boolean;
  readonly magnitude: unknown;
}

function splitSign(input: unknown): SignedInput {
  if (typeof input === 'bigint') return splitSign(input.toString());
  if (typeof input === 'number') return { isNegative: input < 0, magnitude: Math.abs(input) };
  if (typeof input !== 'string') return { isNegative: false, magnitude: input };
  const text = input.trim();
  const isNegative = text.startsWith(MINUS);
  return { isNegative, magnitude: isNegative ? text.slice(MINUS.length) : text };
}

/**
 * @internal A signed amount for formatting (rule 3): a minus sign and the digits without it.
 *
 * @param value - A number or decimal text, optionally with a leading minus sign.
 * @returns Whether the amount is below zero, and its digits.
 */
export function parseSignedAmount(value: unknown): { isNegative: boolean; digits: string } {
  const { isNegative, magnitude } = splitSign(value);
  const digits = parseAmountDigits(magnitude);
  return { isNegative: isNegative && !ZERO_DIGITS.test(digits), digits };
}

/**
 * @internal Checks the `as` option of a function that gives back an amount.
 *
 * @param kind - The `as` option the caller passed, `number` when absent.
 * @returns `number` or `text`.
 * @throws {@link MalagasyIntlError} INVALID_TYPE for any other value.
 */
export function resolveResultKind(kind: unknown = DEFAULT_KIND): AmountResultKind {
  if (!RESULT_KINDS.has(kind)) throw new MalagasyIntlError('INVALID_TYPE', BAD_AS_OPTION);
  return kind as AmountResultKind;
}

/**
 * @internal Exact digits as a number, only when the number holds them exactly.
 *
 * @param digits - Canonical decimal text.
 * @returns The number, or PRECISION_LOSS: never a silent rounding.
 */
export function toExactNumber(digits: string): SafeParseResult<number> {
  const value = Number(digits);
  if (value <= MAX_AMOUNT && toPlainDecimal(value) === digits) {
    return { success: true, data: value };
  }
  return failWith(
    'PRECISION_LOSS',
    `${digits} does not fit a number exactly; pass { as: 'text' } for the exact digits.`,
  );
}

/**
 * @internal Gives exact digits back as the options ask, throwing on PRECISION_LOSS.
 *
 * @param digits - Canonical decimal text.
 * @param kind - `number` or `text`.
 * @returns The number or the text.
 */
export function toRequestedKind(digits: string, kind: AmountResultKind): number | string {
  if (kind === 'text') return digits;
  const result = toExactNumber(digits);
  if (!result.success) throw result.error;
  return result.data;
}
