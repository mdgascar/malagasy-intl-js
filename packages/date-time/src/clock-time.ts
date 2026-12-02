import { spell } from '@mdgascar/number-words';
import type { ClockTime } from './calendar-types.ts';
import { assertValidDate, isEpochMilliseconds, madagascarMoment } from './epoch-time.ts';
import { readZonedTime, shiftToMadagascar } from './time-text.ts';
import { DAY_PARTS, MAX_TIME_READ_LENGTH, TIME_WORDS } from './generated/date-formats.ts';
import { MalagasyIntlError, failWith, type SafeParseResult } from './generated/error-codes.ts';

const HOURS_PER_DAY = 24;
const HOURS_ON_THE_CLOCK = 12;
const MINUTES_PER_HOUR = 60;
/** @internal Every character people type for the apostrophe of "amin'ny". */
export const APOSTROPHE_CHARACTERS = '‘’ʼ`´';
const APOSTROPHES = new RegExp(`[${APOSTROPHE_CHARACTERS}]`, 'g');
const PLAIN_APOSTROPHE = "'";
const BAD_FIELDS_MESSAGE = 'Expected whole numbers for hour and minute.';
const OUT_OF_RANGE_MESSAGE = 'Hours go from 0 to 23 and minutes from 0 to 59.';
const NOT_A_TIME_MESSAGE =
  'Expected a time as HH:MM, HH:MM:SS or 9h30, optionally with a time zone.';
const INVALID_INPUT_MESSAGE = 'Expected HH:MM text, { hour, minute } or a Date.';
const NOT_TEXT_MESSAGE = 'Expected the time as text.';
const TOO_LONG_MESSAGE = `Times are at most ${String(MAX_TIME_READ_LENGTH)} characters.`;
const NOT_A_SPELLED_TIME_MESSAGE =
  "Expected a time such as amin'ny roa ora sy telopolo minitra tolakandro.";
const SPACES = /\s+/gu;

/** Rule 7: the minutes after the hour, counted: "sy dimy minitra"; nothing on the hour. */
function spellMinutes(minute: number): string {
  return minute === 0 ? '' : `${TIME_WORDS.after} ${spell(minute)} ${TIME_WORDS.minuteWord}`;
}

function spellClockTime({ hour, minute }: ClockTime): string {
  const onTheClock = hour % HOURS_ON_THE_CLOCK || HOURS_ON_THE_CLOCK;
  return [
    TIME_WORDS.prefix,
    spell(onTheClock),
    TIME_WORDS.hourWord,
    spellMinutes(minute),
    String(DAY_PARTS[hour]),
  ]
    .filter((word) => word !== '')
    .join(' ');
}

function isWithin(value: unknown, last: number): value is number {
  return typeof value === 'number' && value >= 0 && value <= last;
}

function clockTimeFromFields(fields: object): ClockTime {
  const { hour, minute } = fields as Partial<Record<keyof ClockTime, unknown>>;
  if (!Number.isInteger(hour) || !Number.isInteger(minute)) {
    throw new MalagasyIntlError('INVALID_TYPE', BAD_FIELDS_MESSAGE);
  }
  if (!isWithin(hour, HOURS_PER_DAY - 1) || !isWithin(minute, MINUTES_PER_HOUR - 1)) {
    throw new MalagasyIntlError('OUT_OF_RANGE', OUT_OF_RANGE_MESSAGE);
  }
  return { hour, minute };
}

function clockTimeFromText(text: string): ClockTime {
  const read = readZonedTime(text.trim());
  if (read === undefined) throw new MalagasyIntlError('INVALID_FORMAT', NOT_A_TIME_MESSAGE);
  return shiftToMadagascar(read).clock;
}

function clockTimeFromDate(date: Date): ClockTime {
  assertValidDate(date);
  return { hour: date.getHours(), minute: date.getMinutes() };
}

function toClockTime(time: unknown): ClockTime {
  if (typeof time === 'string') return clockTimeFromText(time);
  if (isEpochMilliseconds(time)) return madagascarMoment(time).clock;
  if (time instanceof Date) return clockTimeFromDate(time);
  if (typeof time === 'object' && time !== null) return clockTimeFromFields(time);
  throw new MalagasyIntlError('INVALID_TYPE', INVALID_INPUT_MESSAGE);
}

/**
 * Says a time of day in Malagasy: `amin'ny`, the hour on a 12-hour clock and `ora` (hour), the minutes, then
 * the part of the day.
 *
 * @param time - `HH:MM` text, `{ hour, minute }`, or a `Date` (read in its local time).
 * @returns The time in words.
 * @throws {@link MalagasyIntlError} `INVALID_FORMAT` for text that is not `HH:MM`, `OUT_OF_RANGE` for an
 *   hour outside 0–23 or a minute outside 0–59, `INVALID_TYPE` for other input.
 *
 * @example
 * ```ts
 * spellTime('14:30'); // "amin'ny roa ora sy telopolo minitra tolakandro"
 * spellTime('07:15'); // "amin'ny fito ora sy dimy ambin'ny folo minitra maraina"
 * spellTime('17:45'); // "amin'ny dimy ora sy dimy amby efapolo minitra tolakandro"
 * ```
 */
export function spellTime(time: string | number | ClockTime | Date): string {
  return spellClockTime(toClockTime(time));
}

/** Every time of the day by its words, built once. */
let byWords: ReadonlyMap<string, ClockTime> | undefined;

function indexSpelledTimes(): ReadonlyMap<string, ClockTime> {
  byWords ??= new Map(
    Array.from({ length: HOURS_PER_DAY * MINUTES_PER_HOUR }, (_, index) => {
      const time = { hour: Math.floor(index / MINUTES_PER_HOUR), minute: index % MINUTES_PER_HOUR };
      return [spellClockTime(time), time] as const;
    }),
  );
  return byWords;
}

/** Case, apostrophes and spacing do not change the time, and "amin'ny" may be left out. */
function normaliseTimeText(text: string): string {
  const words = text
    .toLowerCase()
    .replace(APOSTROPHES, PLAIN_APOSTROPHE)
    .replace(SPACES, ' ')
    .trim();
  return words.startsWith(`${TIME_WORDS.prefix} `) ? words : `${TIME_WORDS.prefix} ${words}`;
}

/**
 * Reads a time said in Malagasy without throwing.
 *
 * @param text - A time as {@link spellTime} says it.
 * @returns `{ success: true, data }` with the time, or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * const result = safeParseTime("amin'ny roa ora sy telopolo minitra tolakandro");
 * if (result.success) result.data; // { hour: 14, minute: 30 }
 * ```
 */
export function safeParseTime(text: unknown): SafeParseResult<ClockTime> {
  if (typeof text !== 'string') return failWith('INVALID_TYPE', NOT_TEXT_MESSAGE);
  if (text.length > MAX_TIME_READ_LENGTH) {
    return failWith('INVALID_FORMAT', TOO_LONG_MESSAGE);
  }
  const time = indexSpelledTimes().get(normaliseTimeText(text));
  if (time === undefined) {
    return failWith('INVALID_FORMAT', NOT_A_SPELLED_TIME_MESSAGE);
  }
  return { success: true, data: time };
}

/**
 * Reads a time said in Malagasy back into hour and minute: the inverse of {@link spellTime}.
 *
 * @param text - A time as {@link spellTime} says it, in any case and spacing, with or without
 *   `amin'ny`.
 * @returns The time.
 * @throws {@link MalagasyIntlError} `INVALID_TYPE` for non-strings, `INVALID_FORMAT` for anything else.
 *
 * @example
 * ```ts
 * parseTime("amin'ny roa ora sy telopolo minitra tolakandro"); // { hour: 14, minute: 30 }
 * ```
 */
export function parseTime(text: string): ClockTime {
  const result = safeParseTime(text);
  if (!result.success) throw result.error;
  return result.data;
}

/**
 * Reads a time said in Malagasy, or gives `undefined` instead of throwing.
 *
 * @param text - A time as {@link spellTime} says it.
 * @returns The time, or `undefined` when {@link parseTime} would throw.
 *
 * @example
 * ```ts
 * tryParseTime("amin'ny fito ora maraina"); // { hour: 7, minute: 0 }
 * tryParseTime('seven'); // undefined
 * ```
 */
export function tryParseTime(text: unknown): ClockTime | undefined {
  const result = safeParseTime(text);
  return result.success ? result.data : undefined;
}
