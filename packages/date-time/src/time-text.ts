/**
 * Reading a time written as text (rules 7 and 10): `14:30`, `9:05`, `14:30:45` (seconds are
 * dropped, never rounded), the Malagasy and French way, `9h30` or `14h`, and any of them
 * followed by a time zone (`Z`, `+03:00`), which makes it an instant read in Madagascar time.
 */
import { MADAGASCAR_OFFSET_MINUTES } from './generated/date-formats.ts';
import type { ClockTime } from './calendar-types.ts';

const CLOCK_TEXT = /^([01]?\d|2[0-3])(?::([0-5]\d)(?::[0-5]\d)?|h([0-5]\d)?)$/i;
const TIME_ZONE_SUFFIX = /(z|([+-])([01]\d|2[0-3])(?::?([0-5]\d))?)$/i;
const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;
const MINUTES_PER_DAY = HOURS_PER_DAY * MINUTES_PER_HOUR;

/** A time as written, and how many minutes to add to read it in Madagascar time. */
export interface ReadTime {
  readonly clock: ClockTime;
  readonly shiftMinutes: number;
}

/** A time of day in Madagascar, and the days it moved from the written date (-1, 0 or 1). */
export interface ShiftedTime {
  readonly clock: ClockTime;
  readonly dayShift: number;
}

/**
 * @internal The hour and minute of a time written as text, with no time zone.
 *
 * @param text - Time text such as `14:30`, `14:30:45` or `9h30`.
 * @returns The time, or `undefined` when the text is not a time.
 */
export function readClockText(text: string): ClockTime | undefined {
  const match = CLOCK_TEXT.exec(text);
  if (match === null) return undefined;
  const [, hour = '', minute, hourMinute] = match;
  return { hour: Number(hour), minute: Number(minute ?? hourMinute ?? 0) };
}

/** Minutes ahead of UTC that a zone suffix means. */
function zoneOffsetMinutes(sign: string | undefined, hours = '', minutes = ''): number {
  if (sign === undefined) return 0;
  const total = Number(hours) * MINUTES_PER_HOUR + Number(minutes === '' ? 0 : minutes);
  return sign === '-' ? -total : total;
}

/**
 * @internal A time written as text, with its time zone if any (rule 10).
 *
 * @param text - Time text, optionally followed by a zone such as `Z` or `+03:00`.
 * @returns The time and the minutes that move it to Madagascar time, or `undefined`.
 */
export function readZonedTime(text: string): ReadTime | undefined {
  const zone = TIME_ZONE_SUFFIX.exec(text);
  if (zone === null) {
    const clock = readClockText(text);
    return clock === undefined ? undefined : { clock, shiftMinutes: 0 };
  }
  const clock = readClockText(text.slice(0, zone.index));
  if (clock === undefined) return undefined;
  const [, , sign, hours, minutes] = zone;
  return {
    clock,
    shiftMinutes: MADAGASCAR_OFFSET_MINUTES - zoneOffsetMinutes(sign, hours, minutes),
  };
}

/**
 * @internal Moves a time to Madagascar time.
 *
 * @param time - The time as written and its shift.
 * @returns The time of day in Madagascar, and whether the date moved a day.
 */
export function shiftToMadagascar({ clock, shiftMinutes }: ReadTime): ShiftedTime {
  const total = clock.hour * MINUTES_PER_HOUR + clock.minute + shiftMinutes;
  const dayShift = Math.floor(total / MINUTES_PER_DAY);
  const inDay = total - dayShift * MINUTES_PER_DAY;
  return {
    clock: { hour: Math.floor(inDay / MINUTES_PER_HOUR), minute: inDay % MINUTES_PER_HOUR },
    dayShift,
  };
}
