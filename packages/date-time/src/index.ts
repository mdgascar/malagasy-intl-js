/**
 * Malagasy dates and times: dates written and read in Malagasy, times said in words, month
 * and weekday names. Part of malagasy-intl by
 * Mdgascar.
 *
 * @packageDocumentation
 */
export type { CalendarDate } from './calendar-date.ts';
export { formatDate } from './format.ts';
export { spellDateTime, type CalendarDateTime } from './date-time.ts';
export { parseDate, safeParseDate, tryParseDate } from './parse.ts';
export { parseTime, safeParseTime, spellTime, tryParseTime, type ClockTime } from './clock-time.ts';
export { monthName, weekdayName, type NameWidth } from './calendar-names.ts';
export type { DateStyle } from './generated/date-formats.ts';
export {
  MalagasyIntlError,
  SPEC_VERSION,
  describeError,
  type ErrorCode,
  type MessageLocale,
  type SafeParseResult,
} from './generated/error-codes.ts';
export {
  safeFormatDate,
  tryFormatDate,
  safeMonthName,
  tryMonthName,
  safeWeekdayName,
  tryWeekdayName,
  safeSpellTime,
  trySpellTime,
  safeSpellDateTime,
  trySpellDateTime,
} from './safe-writers.ts';
export { parseDateTime, safeParseDateTime, tryParseDateTime } from './parse-date-time.ts';
