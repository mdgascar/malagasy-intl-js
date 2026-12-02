import { addDays, toCalendarDate, type CalendarDate } from './calendar-date.ts';
import { formatDate } from './format.ts';
import { DATE_TIME_PATTERN, type DateStyle } from './generated/date-formats.ts';
import { MalagasyIntlError } from './generated/error-codes.ts';
import { spellTime, type ClockTime } from './clock-time.ts';
import { readZonedTime, shiftToMadagascar } from './time-text.ts';

/**
 * A date and a time of day: calendar fields plus hour and minute.
 *
 * @example
 * ```ts
 * const meeting: CalendarDateTime = { year: 2026, month: 11, day: 23, hour: 14, minute: 30 };
 * ```
 */
export interface CalendarDateTime extends CalendarDate, ClockTime {}

/** Rule 9: an ISO date, then `T` or a space, then the time. */
const DATE_TIME_TEXT = /^(\d{4}-\d{1,2}-\d{1,2})[T ](.+)$/;
const DATE_PLACE = '{1}';
const TIME_PLACE = '{0}';

const DATE_TIME_FORMAT_MESSAGE = 'Expected YYYY-MM-DDTHH:MM, with optional seconds.';
const INVALID_INPUT_MESSAGE = 'Expected YYYY-MM-DDTHH:MM text, date-time fields or a Date.';

/** A date and a time written as text, read in Madagascar time when the time has a zone. */
function readDateAndTime(dateText: string, timeText: string): readonly [CalendarDate, ClockTime] {
  const read = readZonedTime(timeText);
  if (read === undefined) throw new MalagasyIntlError('INVALID_FORMAT', DATE_TIME_FORMAT_MESSAGE);
  const shifted = shiftToMadagascar(read);
  return [addDays(toCalendarDate(dateText), shifted.dayShift), shifted.clock];
}

function splitDateAndTime(
  input: unknown,
): readonly [string | CalendarDate | Date, string | ClockTime | Date] {
  if (typeof input === 'string') {
    const match = DATE_TIME_TEXT.exec(input);
    if (match === null) throw new MalagasyIntlError('INVALID_FORMAT', DATE_TIME_FORMAT_MESSAGE);
    return readDateAndTime(String(match[1]), String(match[2]));
  }
  if (input instanceof Date) return [input, input];
  if (typeof input === 'object' && input !== null) {
    const { year, month, day, hour, minute } = input as CalendarDateTime;
    return [
      { year, month, day },
      { hour, minute },
    ];
  }
  throw new MalagasyIntlError('INVALID_TYPE', INVALID_INPUT_MESSAGE);
}

/**
 * Writes a date and a time in Malagasy: the date in a style, then the time in words.
 *
 * @param dateTime - `YYYY-MM-DDTHH:MM` text (a space may replace the `T`),
 *   `{ year, month, day, hour, minute }`, or a `Date` (read in its local time).
 * @param style - The date style: `long` (default), `full`, `medium`, `short` or `numeric`.
 * @returns The date, then the time in words.
 * @throws {@link MalagasyIntlError} `INVALID_FORMAT` for text that is not a date and a time or a day
 *   that does not exist, `OUT_OF_RANGE` for fields out of range, `INVALID_TYPE` for other
 *   input or an unknown style.
 *
 * @example
 * ```ts
 * spellDateTime('2026-11-23T14:30'); // "23 Novambra 2026 amin'ny roa ora sy telopolo minitra tolakandro"
 * spellDateTime('2026-11-23T14:30', 'full'); // "Alatsinainy 23 Novambra 2026 amin'ny roa ora sy telopolo minitra tolakandro"
 * ```
 */
export function spellDateTime(
  dateTime: string | CalendarDateTime | Date,
  style?: DateStyle,
): string {
  const [date, time] = splitDateAndTime(dateTime);
  const dateText = formatDate(date, style);
  return DATE_TIME_PATTERN.replace(DATE_PLACE, dateText).replace(TIME_PLACE, spellTime(time));
}
