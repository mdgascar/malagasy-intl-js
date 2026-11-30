/**
 * Every malagasy-intl module in one package. Part of malagasy-intl by Mdgascar.
 *
 * @packageDocumentation
 */
export {
  parseWords,
  safeParseWords,
  spell,
  spellOrdinal,
  tryParseWords,
  type NumberSystem,
  type ParseResultKind,
  type ParseWordsOptions,
  type ParsedValue,
  type SpellOptions,
} from '@mdgascar/number-words';
export {
  OPERATOR_NAMES,
  formatPhone,
  isValidPhone,
  parsePhone,
  safeParsePhone,
  tryParsePhone,
  type OperatorId,
  type PhoneArea,
  type PhoneLineType,
  type PhoneNumber,
  type PhoneNumberFormat,
} from '@mdgascar/phone-number';
export {
  ariaryToFmg,
  spellAriary,
  fmgToAriary,
  formatAriary,
  formatFmg,
  parseAriary,
  safeParseAriary,
  tryParseAriary,
  type AmountResultKind,
  type AmountResultOptions,
  type AmountValue,
  type AriaryCurrencyDisplay,
  type AriaryDecimal,
  type AriaryFormatOptions,
  type AriaryGrouping,
  type AriaryParseOptions,
  type AriarySeparatorOptions,
  type AriarySymbolPosition,
} from '@mdgascar/ariary';
export {
  formatDate,
  monthName,
  parseDate,
  parseTime,
  safeParseDate,
  safeParseTime,
  spellDateTime,
  spellTime,
  tryParseDate,
  tryParseTime,
  type ClockTime,
  weekdayName,
  type CalendarDate,
  type CalendarDateTime,
  type DateStyle,
  type NameWidth,
} from '@mdgascar/date-time';
export {
  MalagasyIntlError,
  SPEC_VERSION,
  type ErrorCode,
  type SafeParseResult,
} from '@mdgascar/phone-number';
export { safeSpell, safeSpellOrdinal, trySpell, trySpellOrdinal } from '@mdgascar/number-words';
export {
  safeAriaryToFmg,
  safeFmgToAriary,
  safeFormatAriary,
  safeFormatFmg,
  safeSpellAriary,
  tryAriaryToFmg,
  tryFmgToAriary,
  tryFormatAriary,
  tryFormatFmg,
  trySpellAriary,
} from '@mdgascar/ariary';
export { safeFormatPhone, tryFormatPhone } from '@mdgascar/phone-number';
export {
  safeFormatDate,
  safeMonthName,
  safeSpellDateTime,
  safeSpellTime,
  safeWeekdayName,
  tryFormatDate,
  tryMonthName,
  trySpellDateTime,
  trySpellTime,
  tryWeekdayName,
} from '@mdgascar/date-time';
