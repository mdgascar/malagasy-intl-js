import {
  CURRENCY_CODE,
  CURRENCY_SYMBOL,
  FRANC_CODE,
  FRANC_SYMBOL,
  GROUP_SIZE,
  SYMBOL_SEPARATOR,
} from './generated/currency-format.ts';
import { MalagasyIntlError } from './generated/error-codes.ts';
import { assertKnownOptions } from './known-options.ts';
import { parseSignedAmount } from './amount-digits.ts';
import {
  assertOptionsObject,
  resolveDecimalSeparator,
  formatGroupingId,
  resolveGrouping,
  type AriarySeparatorOptions,
} from './separator-options.ts';

/**
 * Where the currency symbol goes: `after` (default, `1 500 Ar`) or `before` (`Ar 1 500`).
 *
 * @example
 * ```ts
 * const position: AriarySymbolPosition = 'after';
 * ```
 */
export type AriarySymbolPosition = 'before' | 'after';

/**
 * How the currency is shown: `symbol` (default, `Ar`) or the ISO 4217 `code`
 * (`MGA`; `MGF` for old francs).
 *
 * @example
 * ```ts
 * const display: AriaryCurrencyDisplay = 'code';
 * ```
 */
export type AriaryCurrencyDisplay = 'symbol' | 'code';

/**
 * Layout options for {@link formatAriary} and {@link formatFmg}.
 *
 * @example
 * ```ts
 * const options: AriaryFormatOptions = { grouping: 'dot', symbolPosition: 'after' };
 * ```
 */
export interface AriaryFormatOptions extends AriarySeparatorOptions {
  /** Symbol `after` (default) or `before` the amount. */
  readonly symbolPosition?: AriarySymbolPosition;
  /** `symbol` (default, `Ar`) or the ISO `code` (`MGA`). */
  readonly currencyDisplay?: AriaryCurrencyDisplay;
}

/** The symbol and the ISO code of each currency. */
interface Currency {
  readonly symbol: string;
  readonly code: string;
}

const ARIARY: Currency = { symbol: CURRENCY_SYMBOL, code: CURRENCY_CODE };
const FRANC: Currency = { symbol: FRANC_SYMBOL, code: FRANC_CODE };
const CURRENCY_DISPLAYS: ReadonlySet<unknown> = new Set<AriaryCurrencyDisplay>(['symbol', 'code']);

const SYMBOL_POSITIONS: ReadonlySet<unknown> = new Set<AriarySymbolPosition>(['before', 'after']);
const DECIMAL_POINT = '.';
const MINUS = '-';
const DEFAULT_SYMBOL_POSITION: AriarySymbolPosition = 'after';
const DEFAULT_CURRENCY_DISPLAY: AriaryCurrencyDisplay = 'symbol';
const DIGIT_GROUP_BOUNDARY = new RegExp(`\\B(?=(\\d{${String(GROUP_SIZE)}})+(?!\\d))`, 'g');
const FORMAT_OPTION_NAMES = ['grouping', 'decimal', 'symbolPosition', 'currencyDisplay'] as const;

/**
 * @internal The digits of a whole number in groups of three.
 *
 * @param whole - Digits with no sign or decimals.
 * @param separator - The thousand separator.
 * @returns The grouped digits.
 */
export function groupThousands(whole: string, separator: string): string {
  return whole.replace(DIGIT_GROUP_BOUNDARY, separator);
}

interface Layout {
  readonly grouping: string;
  readonly decimal: string;
  readonly symbolPosition: AriarySymbolPosition;
  readonly display: AriaryCurrencyDisplay;
}

function resolveLayout(options: unknown): Layout {
  assertOptionsObject(options);
  assertKnownOptions(options, FORMAT_OPTION_NAMES);
  const { symbolPosition = DEFAULT_SYMBOL_POSITION, currencyDisplay = DEFAULT_CURRENCY_DISPLAY } =
    options as AriaryFormatOptions;
  if (!SYMBOL_POSITIONS.has(symbolPosition)) {
    throw new MalagasyIntlError('INVALID_TYPE', 'symbolPosition is before or after.');
  }
  if (!CURRENCY_DISPLAYS.has(currencyDisplay)) {
    throw new MalagasyIntlError('INVALID_TYPE', 'currencyDisplay is symbol or code.');
  }
  const decimal = resolveDecimalSeparator(options);
  const grouping = resolveGrouping(formatGroupingId(options), decimal);
  return { grouping, decimal, symbolPosition, display: currencyDisplay };
}

function placeSymbol(text: string, symbol: string, position: AriarySymbolPosition): string {
  return position === 'after'
    ? `${text}${SYMBOL_SEPARATOR}${symbol}`
    : `${symbol}${SYMBOL_SEPARATOR}${text}`;
}

/** Groups the whole part only; decimals follow a comma as they are, never grouped or rounded. */
function assembleAmountText(
  amount: unknown,
  currency: Currency,
  options: AriaryFormatOptions,
): string {
  const { isNegative, digits } = parseSignedAmount(amount);
  const layout = resolveLayout(options);
  const symbol = currency[layout.display];
  const [whole = '', decimals] = digits.split(DECIMAL_POINT);
  const grouped = groupThousands(whole, layout.grouping);
  const number = decimals === undefined ? grouped : `${grouped}${layout.decimal}${decimals}`;
  return placeSymbol(isNegative ? `${MINUS}${number}` : number, symbol, layout.symbolPosition);
}

/**
 * Writes an Ariary amount the Malagasy way: digits grouped by no-break spaces, then the symbol `Ar`.
 *
 * @param amount - Ariary from 0 to `Number.MAX_SAFE_INTEGER` (negative amounts too), whole or
 *   decimal, a `bigint`, or decimal text such as `'1500.25'`, written exactly.
 * @param options - Optional `grouping` (`space`, `dot` or `comma`), `decimal` (`comma` or `dot`),
 *   `symbolPosition` (`after` or `before`) and `currencyDisplay` (`symbol` or `code`). The defaults are the Malagasy way.
 * @returns The formatted amount, e.g. `1 500 Ar` or `1 500,5 Ar` (the spaces are U+00A0).
 * @throws {@link MalagasyIntlError} `INVALID_TYPE` for a value that is not a finite number or text, or
 *   unknown options; `INVALID_FORMAT` for text that is not plain decimal; `OUT_OF_RANGE` for a
 *   number outside 0 to `Number.MAX_SAFE_INTEGER`.
 *
 * @example
 * ```ts
 * formatAriary(1500); // '1 500 Ar'
 * formatAriary(1500, { grouping: 'dot', symbolPosition: 'before' }); // 'Ar 1.500'
 * formatAriary(1500.5); // '1 500,5 Ar'
 * formatAriary(1500, { currencyDisplay: 'code' }); // '1 500 MGA'
 * ```
 */
export function formatAriary(
  amount: number | string | bigint,
  options: AriaryFormatOptions = {},
): string {
  return assembleAmountText(amount, ARIARY, options);
}

/**
 * Writes an amount in old Malagasy francs, with the same layout as {@link formatAriary}.
 *
 * @param francs - Francs from 0 to `Number.MAX_SAFE_INTEGER` (negative too), whole or decimal,
 *   a `bigint`, or decimal text.
 * @param options - Same options as {@link formatAriary}.
 * @returns The formatted amount, e.g. `7 500 Fmg`.
 * @throws {@link MalagasyIntlError} as {@link formatAriary}.
 *
 * @example
 * ```ts
 * formatFmg(7500); // '7 500 Fmg'
 * ```
 */
export function formatFmg(
  francs: number | string | bigint,
  options: AriaryFormatOptions = {},
): string {
  return assembleAmountText(francs, FRANC, options);
}
