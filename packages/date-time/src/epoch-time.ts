/**
 * Timestamps (rule 11): a whole number from `EPOCH_MIN_MILLISECONDS` up is Unix time in
 * milliseconds, read in Madagascar time (rule 10).
 */
import type { CalendarDate } from './calendar-date.ts';
import type { ClockTime } from './clock-time.ts';
import {
  EPOCH_MAX_MILLISECONDS,
  EPOCH_MIN_MILLISECONDS,
  MADAGASCAR_OFFSET_MINUTES,
} from './generated/date-formats.ts';

const MILLISECONDS_PER_MINUTE = 60_000;
const MONTH_NUMBER_OFFSET = 1;

/** A date and a time of day, as they are in Madagascar at one instant. */
export interface MadagascarMoment {
  readonly date: CalendarDate;
  readonly clock: ClockTime;
}

/**
 * @internal Whether a value is a timestamp in milliseconds: a whole number from the minimum up.
 * Smaller numbers are not guessed, they are probably Unix seconds or a number like 20261123.
 *
 * @param value - Any value.
 * @returns `true` when it is read as milliseconds.
 */
export function isEpochMilliseconds(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= EPOCH_MIN_MILLISECONDS &&
    value <= EPOCH_MAX_MILLISECONDS
  );
}

/**
 * @internal The date and the time of day in Madagascar at an instant.
 *
 * @param milliseconds - Unix time in milliseconds.
 * @returns The calendar date and the clock time there.
 */
export function madagascarMoment(milliseconds: number): MadagascarMoment {
  const moved = new Date(milliseconds + MADAGASCAR_OFFSET_MINUTES * MILLISECONDS_PER_MINUTE);
  return {
    date: {
      year: moved.getUTCFullYear(),
      month: moved.getUTCMonth() + MONTH_NUMBER_OFFSET,
      day: moved.getUTCDate(),
    },
    clock: { hour: moved.getUTCHours(), minute: moved.getUTCMinutes() },
  };
}
