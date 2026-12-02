/**
 * The safe forms of this package's writing functions: `safe…` returns the value or the error,
 * `try…` returns the value or `undefined`. Neither throws.
 */
import { safeCall, tryCall, type SafeParseResult } from './generated/error-codes.ts';
import { formatDate } from './format.ts';
import { monthName, weekdayName } from './calendar-names.ts';
import { spellTime } from './clock-time.ts';
import { spellDateTime } from './date-time.ts';

/**
 * Like {@link formatDate}, but returns the error instead of throwing it.
 *
 * @param args - The arguments of {@link formatDate}.
 * @returns `{ success: true, data }` or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * safeFormatDate('2026-11-23'); // { success: true, data: '23 Novambra 2026' }
 * safeFormatDate('2026-02-30').success; // false
 * ```
 */
export function safeFormatDate(
  ...args: Parameters<typeof formatDate>
): SafeParseResult<ReturnType<typeof formatDate>> {
  return safeCall(() => formatDate(...args));
}

/**
 * Like {@link formatDate}, but returns `undefined` instead of throwing.
 *
 * @param args - The arguments of {@link formatDate}.
 * @returns The value, or `undefined`.
 *
 * @example
 * ```ts
 * tryFormatDate('2026-11-23'); // '23 Novambra 2026'
 * tryFormatDate('2026-02-30'); // undefined
 * ```
 */
export function tryFormatDate(
  ...args: Parameters<typeof formatDate>
): ReturnType<typeof formatDate> | undefined {
  return tryCall(() => formatDate(...args));
}

/**
 * Like {@link monthName}, but returns the error instead of throwing it.
 *
 * @param args - The arguments of {@link monthName}.
 * @returns `{ success: true, data }` or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * safeMonthName(11); // { success: true, data: 'Novambra' }
 * safeMonthName(13).success; // false
 * ```
 */
export function safeMonthName(
  ...args: Parameters<typeof monthName>
): SafeParseResult<ReturnType<typeof monthName>> {
  return safeCall(() => monthName(...args));
}

/**
 * Like {@link monthName}, but returns `undefined` instead of throwing.
 *
 * @param args - The arguments of {@link monthName}.
 * @returns The value, or `undefined`.
 *
 * @example
 * ```ts
 * tryMonthName(11); // 'Novambra'
 * tryMonthName(13); // undefined
 * ```
 */
export function tryMonthName(
  ...args: Parameters<typeof monthName>
): ReturnType<typeof monthName> | undefined {
  return tryCall(() => monthName(...args));
}

/**
 * Like {@link weekdayName}, but returns the error instead of throwing it.
 *
 * @param args - The arguments of {@link weekdayName}.
 * @returns `{ success: true, data }` or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * safeWeekdayName(1); // { success: true, data: 'Alatsinainy' }
 * safeWeekdayName(8).success; // false
 * ```
 */
export function safeWeekdayName(
  ...args: Parameters<typeof weekdayName>
): SafeParseResult<ReturnType<typeof weekdayName>> {
  return safeCall(() => weekdayName(...args));
}

/**
 * Like {@link weekdayName}, but returns `undefined` instead of throwing.
 *
 * @param args - The arguments of {@link weekdayName}.
 * @returns The value, or `undefined`.
 *
 * @example
 * ```ts
 * tryWeekdayName(1); // 'Alatsinainy'
 * tryWeekdayName(8); // undefined
 * ```
 */
export function tryWeekdayName(
  ...args: Parameters<typeof weekdayName>
): ReturnType<typeof weekdayName> | undefined {
  return tryCall(() => weekdayName(...args));
}

/**
 * Like {@link spellTime}, but returns the error instead of throwing it.
 *
 * @param args - The arguments of {@link spellTime}.
 * @returns `{ success: true, data }` or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * safeSpellTime('14:30'); // { success: true, data: "amin'ny roa ora sy telopolo minitra tolakandro" }
 * safeSpellTime('25:00').success; // false
 * ```
 */
export function safeSpellTime(
  ...args: Parameters<typeof spellTime>
): SafeParseResult<ReturnType<typeof spellTime>> {
  return safeCall(() => spellTime(...args));
}

/**
 * Like {@link spellTime}, but returns `undefined` instead of throwing.
 *
 * @param args - The arguments of {@link spellTime}.
 * @returns The value, or `undefined`.
 *
 * @example
 * ```ts
 * trySpellTime('14:30'); // "amin'ny roa ora sy telopolo minitra tolakandro"
 * trySpellTime('25:00'); // undefined
 * ```
 */
export function trySpellTime(
  ...args: Parameters<typeof spellTime>
): ReturnType<typeof spellTime> | undefined {
  return tryCall(() => spellTime(...args));
}

/**
 * Like {@link spellDateTime}, but returns the error instead of throwing it.
 *
 * @param args - The arguments of {@link spellDateTime}.
 * @returns `{ success: true, data }` or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * safeSpellDateTime('2026-11-23T14:30'); // { success: true, data: "23 Novambra 2026 amin'ny roa ora sy telopolo minitra tolakandro" }
 * safeSpellDateTime('2026-11-23').success; // false
 * ```
 */
export function safeSpellDateTime(
  ...args: Parameters<typeof spellDateTime>
): SafeParseResult<ReturnType<typeof spellDateTime>> {
  return safeCall(() => spellDateTime(...args));
}

/**
 * Like {@link spellDateTime}, but returns `undefined` instead of throwing.
 *
 * @param args - The arguments of {@link spellDateTime}.
 * @returns The value, or `undefined`.
 *
 * @example
 * ```ts
 * trySpellDateTime('2026-11-23T14:30'); // "23 Novambra 2026 amin'ny roa ora sy telopolo minitra tolakandro"
 * trySpellDateTime('2026-11-23'); // undefined
 * ```
 */
export function trySpellDateTime(
  ...args: Parameters<typeof spellDateTime>
): ReturnType<typeof spellDateTime> | undefined {
  return tryCall(() => spellDateTime(...args));
}
