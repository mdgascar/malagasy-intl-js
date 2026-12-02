import { MAX_YEAR, MIN_YEAR, WEEKDAY_NAMES } from './generated/date-formats.ts';
import { isEpochMilliseconds, madagascarMoment } from './epoch-time.ts';
import { readZonedTime, shiftToMadagascar } from './time-text.ts';
import { MalagasyIntlError } from './generated/error-codes.ts';

/**
 * A calendar date: year 1–9999, month 1–12, day of the month.
 *
 * @example
 * ```ts
 * const independenceDay: CalendarDate = { year: 1960, month: 6, day: 26 };
 * ```
 */
export interface CalendarDate {
  /** Year, 1 to 9999. */
  readonly year: number;
  /** Month, 1 (Janoary) to 12 (Desambra). */
  readonly month: number;
  /** Day of the month, 1 to 31. */
  readonly day: number;
}

/** @internal ISO month number. */
export type MonthNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
/** @internal ISO weekday: Monday 1 … Sunday 7. */
export type IsoWeekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;

const ISO_DATE = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T ](.+))?$/;
const DAYS_PER_WEEK = WEEKDAY_NAMES.length - 1;
/** JavaScript numbers Sunday 0; ISO 8601 numbers it 7. */
const JAVASCRIPT_SUNDAY = 0;

/** A UTC date at midnight, so the calendar checks never depend on the local time zone. */
function utcDate({ year, month, day }: CalendarDate): Date {
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  return date;
}

function isRealDate(date: CalendarDate): boolean {
  const probe = utcDate(date);
  return (
    probe.getUTCFullYear() === date.year &&
    probe.getUTCMonth() === date.month - 1 &&
    probe.getUTCDate() === date.day
  );
}

function assertRealDate(
  date: CalendarDate,
  impossibleDateCode: 'INVALID_FORMAT' | 'OUT_OF_RANGE',
): CalendarDate {
  if (date.year < MIN_YEAR || date.year > MAX_YEAR) {
    throw new MalagasyIntlError(
      'OUT_OF_RANGE',
      `Years go from ${String(MIN_YEAR)} to ${String(MAX_YEAR)}.`,
    );
  }
  if (!isRealDate(date))
    throw new MalagasyIntlError(impossibleDateCode, 'This day does not exist.');
  return date;
}

/**
 * @internal Checks fields read from text: a year outside 1–9999 is OUT_OF_RANGE, a day that
 * does not exist is INVALID_FORMAT (rule 3).
 *
 * @param date - Fields read from text.
 * @returns The same fields, when they are a real date.
 */
export function assertRealTextDate(date: CalendarDate): CalendarDate {
  return assertRealDate(date, 'INVALID_FORMAT');
}

/**
 * @internal A date some days later (or earlier), from the calendar of UTC so no local time zone
 * can move it. Years outside 1 to 9999 are `OUT_OF_RANGE`.
 *
 * @param date - The date to move.
 * @param days - How many days to add: -1, 0 or 1 for a time zone shift.
 * @returns The moved date.
 */
export function addDays(date: CalendarDate, days: number): CalendarDate {
  if (days === 0) return date;
  const moved = utcDate(date);
  moved.setUTCDate(moved.getUTCDate() + days);
  return assertRealDate(
    { year: moved.getUTCFullYear(), month: moved.getUTCMonth() + 1, day: moved.getUTCDate() },
    'OUT_OF_RANGE',
  );
}

function calendarDateFromText(text: string): CalendarDate {
  const match = ISO_DATE.exec(text);
  if (match === null)
    throw new MalagasyIntlError('INVALID_FORMAT', 'Expected a date as YYYY-MM-DD.');
  const [, year, month, day, time] = match;
  const written = assertRealTextDate({
    year: Number(year),
    month: Number(month),
    day: Number(day),
  });
  if (time === undefined) return written;
  const read = readZonedTime(time);
  if (read === undefined) {
    throw new MalagasyIntlError(
      'INVALID_FORMAT',
      'Expected a date as YYYY-MM-DD, then an optional time with an optional time zone.',
    );
  }
  return addDays(written, shiftToMadagascar(read).dayShift);
}

function calendarDateFromFields(fields: object): CalendarDate {
  const { year, month, day } = fields as Partial<Record<keyof CalendarDate, unknown>>;
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
    throw new MalagasyIntlError('INVALID_TYPE', 'Expected whole numbers for year, month and day.');
  }
  return assertRealDate({ year, month, day } as CalendarDate, 'OUT_OF_RANGE');
}

function calendarDateFromDate(date: Date): CalendarDate {
  if (Number.isNaN(date.getTime())) throw new MalagasyIntlError('INVALID_FORMAT', 'Invalid Date.');
  const fields = { year: date.getFullYear(), month: date.getMonth() + 1, day: date.getDate() };
  return assertRealDate(fields, 'OUT_OF_RANGE');
}

/**
 * @internal Reads any accepted date input at the public boundary.
 *
 * @param input - `YYYY-MM-DD` text, calendar fields or a `Date`.
 * @returns The validated calendar date.
 */
export function toCalendarDate(input: unknown): CalendarDate {
  if (typeof input === 'string') return calendarDateFromText(input.trim());
  if (isEpochMilliseconds(input)) return madagascarMoment(input).date;
  if (input instanceof Date) return calendarDateFromDate(input);
  if (typeof input === 'object' && input !== null) return calendarDateFromFields(input);
  throw new MalagasyIntlError(
    'INVALID_TYPE',
    'Expected YYYY-MM-DD text, { year, month, day } or a Date.',
  );
}

/**
 * @internal ISO weekday of a valid calendar date.
 *
 * @param date - A date already assertRealDate by {@link toCalendarDate}.
 * @returns Monday 1 … Sunday 7.
 */
export function isoWeekdayOf(date: CalendarDate): IsoWeekday {
  const weekday = utcDate(date).getUTCDay();
  return (weekday === JAVASCRIPT_SUNDAY ? DAYS_PER_WEEK : weekday) as IsoWeekday;
}
