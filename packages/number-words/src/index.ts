/**
 * Malagasy number words. Part of malagasy-intl by Mdgascar.
 *
 * @packageDocumentation
 */
export { spell } from './spell.ts';
export type { NumberSystem, SpellOptions } from './number-system.ts';
export { spellOrdinal } from './ordinal.ts';
export {
  parseWords,
  safeParseWords,
  tryParseWords,
  type ParseResultKind,
  type ParsedValue,
  type ParseWordsOptions,
} from './parse.ts';
export {
  MalagasyIntlError,
  SPEC_VERSION,
  type ErrorCode,
  type SafeParseResult,
} from './generated/error-codes.ts';
export { safeSpell, trySpell, safeSpellOrdinal, trySpellOrdinal } from './safe-writers.ts';
