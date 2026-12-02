/**
 * Malagasy number words. Part of malagasy-intl by Mdgascar.
 *
 * @packageDocumentation
 */
export { spell } from './spell.ts';
export type { NumberSystem, SpellOptions } from './number-system.ts';
export { spellOrdinal } from './ordinal.ts';
export { parseWords, safeParseWords, tryParseWords } from './parse.ts';
export type { ParseResultKind, ParsedValue, ParseWordsOptions } from './parse-result.ts';
export { parseOrdinal, safeParseOrdinal, tryParseOrdinal } from './parse-ordinal.ts';
export {
  MalagasyIntlError,
  SPEC_VERSION,
  describeError,
  type ErrorCode,
  type MessageLocale,
  type SafeParseResult,
} from './generated/error-codes.ts';
export { safeSpell, trySpell, safeSpellOrdinal, trySpellOrdinal } from './safe-writers.ts';
