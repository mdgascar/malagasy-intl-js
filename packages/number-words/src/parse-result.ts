/**
 * What a reader gives back: the exact decimal digits as text, or a number when it holds them.
 */
import { toPlainDecimal } from './exact-decimal.ts';
import { failWith, type SafeParseResult } from './generated/error-codes.ts';

/**
 * What {@link parseWords} gives back: a `number` (default), or the exact decimal `text`.
 *
 * @example
 * ```ts
 * const exact: ParseResultKind = 'text';
 * ```
 */
export type ParseResultKind = 'number' | 'text';

/**
 * Options for {@link parseWords}.
 *
 * @example
 * ```ts
 * const options: ParseWordsOptions = { as: 'text' };
 * ```
 */
export interface ParseWordsOptions {
  /** `number` (default), or `text` for the exact decimal digits of any size. */
  readonly as?: ParseResultKind;
}

/**
 * The value a reader gives back for a {@link ParseResultKind}: `string` for `text`, otherwise
 * `number`.
 *
 * @example
 * ```ts
 * const digits: ParsedValue<'text'> = '2000';
 * ```
 */
export type ParsedValue<Kind extends ParseResultKind> = Kind extends 'text' ? string : number;

const RESULT_KINDS: ReadonlySet<unknown> = new Set<ParseResultKind>(['number', 'text']);
const OPTION_KEYS: ReadonlySet<string> = new Set(['as']);
const DEFAULT_KIND: ParseResultKind = 'number';
const BAD_AS_OPTION = "as is 'number' or 'text'.";

/**
 * @internal The `as` option of a reader, after checking the options.
 *
 * @param options - The options the caller passed.
 * @returns `number` or `text`, or `INVALID_TYPE` for bad options.
 */
export function readResultKind(options: unknown): SafeParseResult<ParseResultKind> {
  if (typeof options !== 'object' || options === null)
    return failWith('INVALID_TYPE', BAD_AS_OPTION);
  if (Object.keys(options).some((key) => !OPTION_KEYS.has(key))) {
    return failWith('INVALID_TYPE', BAD_AS_OPTION);
  }
  const { as = DEFAULT_KIND } = options as ParseWordsOptions;
  return RESULT_KINDS.has(as)
    ? { success: true, data: as }
    : failWith('INVALID_TYPE', BAD_AS_OPTION);
}

/**
 * @internal A number only when it holds the digits exactly: never a silent rounding.
 *
 * @param text - Plain digits.
 * @returns The number, or `PRECISION_LOSS`.
 */
export function toExactNumber(text: string): SafeParseResult<number> {
  const value = Number(text);
  if (value <= Number.MAX_SAFE_INTEGER && toPlainDecimal(value) === text) {
    return { success: true, data: value };
  }
  return failWith(
    'PRECISION_LOSS',
    `${text} does not fit a number exactly; pass { as: 'text' } for the exact digits.`,
  );
}

/**
 * @internal The digits as the options ask for them.
 *
 * @param digits - Plain digits.
 * @param kind - `number` or `text`.
 * @returns The text, or the number or `PRECISION_LOSS`.
 */
export function toRequestedKind(
  digits: string,
  kind: ParseResultKind,
): SafeParseResult<number | string> {
  return kind === 'text' ? { success: true, data: digits } : toExactNumber(digits);
}
