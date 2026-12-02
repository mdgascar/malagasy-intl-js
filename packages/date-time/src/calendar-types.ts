/** The plain values of dates and times that every other file reads and writes. */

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

/**
 * A time of day: hour 0–23 and minute 0–59.
 *
 * @example
 * ```ts
 * const time: ClockTime = { hour: 14, minute: 30 };
 * ```
 */
export interface ClockTime {
  /** Hour, 0 to 23. */
  readonly hour: number;
  /** Minute, 0 to 59. */
  readonly minute: number;
}
