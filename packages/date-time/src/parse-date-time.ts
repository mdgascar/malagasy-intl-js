/**
 * Reading a date and a time back (rule 12): the inverse of `spellDateTime`.
 */
import { safeParseTime } from './clock-time.ts';
import type { CalendarDateTime } from './date-time.ts';
import { TIME_WORDS, type DateStyle } from './generated/date-formats.ts';
import {
  MalagasyIntlError,
  type ErrorCode,
  type SafeParseResult,
} from './generated/error-codes.ts';
import { safeParseDate } from './parse.ts';

const APOSTROPHES = "['‘’ʼ`´]";
const PLAIN_APOSTROPHE = /'/g;
const TIME_MARKER = new RegExp(
  `\\s${TIME_WORDS.prefix.replace(PLAIN_APOSTROPHE, APOSTROPHES)}(?:\\s|$)`,
  'iu',
);
const NOT_TEXT = 'Expected the date and time as text.';
const NOT_A_DATE_AND_TIME =
  "Expected a date and a time such as 23 Novambra 2026 amin'ny roa ora sy telopolo minitra tolakandro.";

function failWith(code: ErrorCode, message: string): SafeParseResult<never> {
  return { success: false, error: new MalagasyIntlError(code, message) };
}

/**
 * Reads a date and a time, as {@link spellDateTime} writes them, without throwing.
 *
 * @param text - A date in any style, then `amin'ny` and the time in words.
 * @param style - Optional date style to read; every style is tried when omitted.
 * @returns `{ success: true, data }` with the fields, or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * const result = safeParseDateTime("23 Novambra 2026 amin'ny roa ora tolakandro");
 * if (result.success) result.data.hour; // 14
 * ```
 */
export function safeParseDateTime(
  text: unknown,
  style?: DateStyle,
): SafeParseResult<CalendarDateTime> {
  if (typeof text !== 'string') return failWith('INVALID_TYPE', NOT_TEXT);
  const at = text.search(TIME_MARKER);
  if (at < 0) return failWith('INVALID_FORMAT', NOT_A_DATE_AND_TIME);
  const date = safeParseDate(text.slice(0, at), style);
  if (!date.success) return date;
  const time = safeParseTime(text.slice(at));
  return time.success ? { success: true, data: { ...date.data, ...time.data } } : time;
}

/**
 * Reads a date and a time back into fields: the inverse of {@link spellDateTime}.
 *
 * @param text - A date in any style, then `amin'ny` and the time in words.
 * @param style - Optional date style to read.
 * @returns `{ year, month, day, hour, minute }`.
 * @throws {@link MalagasyIntlError} `INVALID_TYPE` for non-strings, `INVALID_FORMAT` for text that
 *   is not a date and a time, `OUT_OF_RANGE` for a year outside 1 to 9999.
 *
 * @example
 * ```ts
 * parseDateTime("23 Novambra 2026 amin'ny roa ora sy telopolo minitra tolakandro");
 * // { year: 2026, month: 11, day: 23, hour: 14, minute: 30 }
 * ```
 */
export function parseDateTime(text: string, style?: DateStyle): CalendarDateTime {
  const result = safeParseDateTime(text, style);
  if (!result.success) throw result.error;
  return result.data;
}

/**
 * Reads a date and a time, or gives `undefined` instead of throwing.
 *
 * @param text - A date and a time as {@link spellDateTime} writes them.
 * @param style - Optional date style to read.
 * @returns The fields, or `undefined` when {@link parseDateTime} would throw.
 *
 * @example
 * ```ts
 * tryParseDateTime("23 Novambra 2026 amin'ny roa ora tolakandro")?.hour; // 14
 * tryParseDateTime('23 Novambra 2026'); // undefined
 * ```
 */
export function tryParseDateTime(text: unknown, style?: DateStyle): CalendarDateTime | undefined {
  const result = safeParseDateTime(text, style);
  return result.success ? result.data : undefined;
}
