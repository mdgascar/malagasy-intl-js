import {
  MAX_READ_LENGTH,
  MONTH_ABBREVIATIONS,
  MONTH_NAMES,
  STYLE_PATTERNS,
  WEEKDAY_NAMES,
  type DateStyle,
} from './generated/date-formats.ts';
import {
  MalagasyIntlError,
  type ErrorCode,
  type SafeParseResult,
} from './generated/error-codes.ts';
import { assertRealTextDate, isoWeekdayOf, type CalendarDate } from './calendar-date.ts';

type PatternToken = 'EEEE' | 'MMMM' | 'MMM' | 'MM' | 'dd' | 'd' | 'y';

/** Fields read from one style, before the calendar checks them. */
interface ReadFields {
  readonly year: number;
  readonly month: number;
  readonly day: number;
  readonly weekday: number | undefined;
}

type FieldName = keyof ReadFields;

/**
 * Each pattern letter (CLDR, as in formatDate) becomes a capture: names by their index,
 * numbers as people type them (one or two digits for day and month, up to four for the year).
 */
const PATTERN_TOKEN = /EEEE|MMMM|MMM|MM|dd|d|y|\s+|[^\sEMdy]+/g;
const REGEX_SPECIAL = /[\\^$.*+?()[\]{}|-]/g;
const ANY_SPACE = '\\s+';
const SLASH = '/';
const NUMERIC_SEPARATOR = '[/.-]';
const DAY_OR_MONTH = '(\\d{1,2})';
const YEAR = '(\\d{1,4})';
const WHITESPACE = /^\s+$/;

function namesPattern(names: readonly string[]): string {
  return `(${names.filter((name) => name !== '').join('|')})`;
}

const TOKEN_PATTERNS: Readonly<Record<PatternToken, readonly [string, FieldName]>> = {
  EEEE: [namesPattern(WEEKDAY_NAMES), 'weekday'],
  MMMM: [namesPattern(MONTH_NAMES), 'month'],
  MMM: [namesPattern(MONTH_ABBREVIATIONS), 'month'],
  MM: [DAY_OR_MONTH, 'month'],
  dd: [DAY_OR_MONTH, 'day'],
  d: [DAY_OR_MONTH, 'day'],
  y: [YEAR, 'year'],
};

interface StyleReader {
  readonly pattern: RegExp;
  readonly fields: readonly [FieldName, PatternToken][];
}

function buildStyleReader(stylePattern: string): StyleReader {
  const fields: [FieldName, PatternToken][] = [];
  const source = Array.from(stylePattern.matchAll(PATTERN_TOKEN), ([part]) => {
    if (WHITESPACE.test(part)) return ANY_SPACE;
    if (part === SLASH) return NUMERIC_SEPARATOR;
    const token = TOKEN_PATTERNS[part as PatternToken] as
      (typeof TOKEN_PATTERNS)[PatternToken] | undefined;
    if (token === undefined) return part.replace(REGEX_SPECIAL, '\\$&');
    fields.push([token[1], part as PatternToken]);
    return token[0];
  });
  return { pattern: new RegExp(`^${source.join('')}$`, 'i'), fields };
}

const READERS: ReadonlyMap<DateStyle, StyleReader> = new Map(
  [...STYLE_PATTERNS].map(([style, pattern]) => [style, buildStyleReader(pattern)]),
);

function findNameIndex(names: readonly string[], text: string): number {
  return names.findIndex((name) => name.toLowerCase() === text.toLowerCase());
}

/** The number a capture stands for: a name's index, or the digits. */
function captureToNumber(token: PatternToken, text: string): number {
  if (token === 'EEEE') return findNameIndex(WEEKDAY_NAMES, text);
  if (token === 'MMMM') return findNameIndex(MONTH_NAMES, text);
  if (token === 'MMM') return findNameIndex(MONTH_ABBREVIATIONS, text);
  return Number(text);
}

function matchStyle(text: string, reader: StyleReader): ReadFields | undefined {
  const match = reader.pattern.exec(text);
  if (match === null) return undefined;
  const fields: Partial<Record<FieldName, number>> = {};
  reader.fields.forEach(([name, token], index) => {
    fields[name] = captureToNumber(token, String(match[index + 1]));
  });
  /** Every style writes a year, a month and a day; the weekday only in `full`. */
  return {
    year: Number(fields.year),
    month: Number(fields.month),
    day: Number(fields.day),
    weekday: fields.weekday,
  };
}

function failWith(code: ErrorCode, message: string): SafeParseResult<never> {
  return { success: false, error: new MalagasyIntlError(code, message) };
}

function styleReadersFor(style: unknown): readonly StyleReader[] | undefined {
  if (style === undefined) return [...READERS.values()];
  const reader = READERS.get(style as DateStyle);
  return reader === undefined ? undefined : [reader];
}

/** The calendar checks the fields; a weekday, when written, must be the date's own. */
function assertDateFields(fields: ReadFields): SafeParseResult<CalendarDate> {
  try {
    const date = assertRealTextDate({ year: fields.year, month: fields.month, day: fields.day });
    if (fields.weekday !== undefined && fields.weekday !== isoWeekdayOf(date)) {
      return failWith('INVALID_FORMAT', 'The weekday does not match the date.');
    }
    return { success: true, data: date };
  } catch (error) {
    return { success: false, error: error as MalagasyIntlError };
  }
}

/**
 * Reads a Malagasy date without throwing.
 *
 * @param text - A date as {@link formatDate} writes it, in any style, any case and spacing.
 * @param style - Optional: read only this style.
 * @returns `{ success: true, data }` with the calendar date, or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * const result = safeParseDate('23 Novambra 2026');
 * if (result.success) result.data; // { year: 2026, month: 11, day: 23 }
 * ```
 */
export function safeParseDate(text: unknown, style?: DateStyle): SafeParseResult<CalendarDate> {
  if (typeof text !== 'string') return failWith('INVALID_TYPE', 'Expected the date as text.');
  const styleReaders = styleReadersFor(style);
  if (styleReaders === undefined) {
    return failWith('INVALID_TYPE', `Style is one of: ${[...READERS.keys()].join(', ')}.`);
  }
  const trimmed = text.trim();
  if (text.length > MAX_READ_LENGTH) {
    return failWith('INVALID_FORMAT', `Dates are at most ${String(MAX_READ_LENGTH)} characters.`);
  }
  const results = styleReaders
    .flatMap((reader) => matchStyle(trimmed, reader) ?? [])
    .map(assertDateFields);
  const [first] = results;
  if (first === undefined) {
    return failWith('INVALID_FORMAT', 'Expected a date such as 23 Novambra 2026 or 23/11/2026.');
  }
  return results.find((result) => result.success) ?? first;
}

/**
 * Reads a Malagasy date back into calendar fields: the inverse of {@link formatDate}.
 *
 * @param text - A date in any style {@link formatDate} writes: `23 Novambra 2026`,
 *   `Alatsinainy 23 Novambra 2026`, `2026 Nov 23`, `2026-11-23` or `23/11/2026`. Case and
 *   spacing do not matter; day and month may have one digit.
 * @param style - Optional: read only this style.
 * @returns The calendar date.
 * @throws {@link MalagasyIntlError} `INVALID_TYPE` for non-strings or an unknown style,
 *   `INVALID_FORMAT` for text in no style, a day that does not exist or a wrong weekday,
 *   `OUT_OF_RANGE` for a year outside 1–9999. Without a style, the styles are tried in order and
 *   the first that reads wins (`5 Mey 12` is 5 May of year 12).
 *
 * @example
 * ```ts
 * parseDate('23 Novambra 2026'); // { year: 2026, month: 11, day: 23 }
 * parseDate('23/11/2026'); // { year: 2026, month: 11, day: 23 }
 * ```
 */
export function parseDate(text: string, style?: DateStyle): CalendarDate {
  const result = safeParseDate(text, style);
  if (!result.success) throw result.error;
  return result.data;
}

/**
 * Reads a Malagasy date, or gives `undefined` instead of throwing.
 *
 * @param text - A date in any style {@link formatDate} writes.
 * @param style - Optional: read only this style.
 * @returns The calendar date, or `undefined` when {@link parseDate} would throw.
 *
 * @example
 * ```ts
 * tryParseDate('23/11/2026'); // { year: 2026, month: 11, day: 23 }
 * tryParseDate('30/02/2026'); // undefined
 * ```
 */
export function tryParseDate(text: unknown, style?: DateStyle): CalendarDate | undefined {
  const result = safeParseDate(text, style);
  return result.success ? result.data : undefined;
}
