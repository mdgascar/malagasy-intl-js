/**
 * Malagasy Ariary amounts: format, read, words and franc conversion. Part of malagasy-intl by
 * Mdgascar.
 *
 * @packageDocumentation
 */
export { ariaryToFmg, spellAriary, fmgToAriary } from './convert.ts';
export {
  formatAriary,
  formatFmg,
  type AriaryCurrencyDisplay,
  type AriaryFormatOptions,
  type AriarySymbolPosition,
} from './format.ts';
export { parseAriary, safeParseAriary, tryParseAriary, type AriaryParseOptions } from './parse.ts';
export type { AriarySeparatorOptions } from './separator-options.ts';
export type { AmountResultKind, AmountResultOptions, AmountValue } from './amount-digits.ts';
export type { AriaryDecimal, AriaryGrouping } from './generated/currency-format.ts';
export type { NumberSystem, SpellOptions } from '@mdgascar/number-words';
export {
  MalagasyIntlError,
  SPEC_VERSION,
  describeError,
  type ErrorCode,
  type MessageLocale,
  type SafeParseResult,
} from './generated/error-codes.ts';
export {
  safeFormatAriary,
  tryFormatAriary,
  safeFormatFmg,
  tryFormatFmg,
  safeSpellAriary,
  trySpellAriary,
  safeFmgToAriary,
  tryFmgToAriary,
  safeAriaryToFmg,
  tryAriaryToFmg,
} from './safe-writers.ts';
export { formatAmountInput } from './amount-input.ts';
