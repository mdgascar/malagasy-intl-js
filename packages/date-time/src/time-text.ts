/**
 * Reading a time written as text (rule 7): `14:30`, `9:05`, `14:30:45` (seconds are dropped,
 * never rounded) and the Malagasy and French way, `9h30` or `14h`.
 */
import type { ClockTime } from './clock-time.ts';

const CLOCK_TEXT = /^([01]?\d|2[0-3])(?::([0-5]\d)(?::[0-5]\d)?|h([0-5]\d)?)$/i;
const TIME_ZONE_SUFFIX = /(?:z|[+-]\d{2}(?::?\d{2})?)$/i;

/** @internal Why a time zone is refused: the local time it means cannot be guessed. */
export const TIME_ZONE_MESSAGE =
  'Time zones are not read: pass a Date, or write the time without the zone.';

/**
 * @internal The hour and minute of a time written as text.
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

/**
 * @internal Whether a time text ends with a time zone (`Z`, `+03:00`).
 *
 * @param text - Time text.
 * @returns `true` when it ends with a zone.
 */
export function hasTimeZone(text: string): boolean {
  return TIME_ZONE_SUFFIX.test(text);
}
