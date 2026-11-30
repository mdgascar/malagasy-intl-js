/**
 * The safe forms of this package's writing functions: `safe…` returns the value or the error,
 * `try…` returns the value or `undefined`. Neither throws.
 */
import { safeCall, tryCall, type SafeParseResult } from './generated/error-codes.ts';
import { formatAriary, formatFmg } from './format.ts';
import { ariaryToFmg, fmgToAriary, spellAriary } from './convert.ts';

/**
 * Like {@link formatAriary}, but returns the error instead of throwing it.
 *
 * @param args - The arguments of {@link formatAriary}.
 * @returns `{ success: true, data }` or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * safeFormatAriary(1500); // { success: true, data: '1 500 Ar' }
 * safeFormatAriary('abc').success; // false
 * ```
 */
export function safeFormatAriary(
  ...args: Parameters<typeof formatAriary>
): SafeParseResult<ReturnType<typeof formatAriary>> {
  return safeCall(() => formatAriary(...args));
}

/**
 * Like {@link formatAriary}, but returns `undefined` instead of throwing.
 *
 * @param args - The arguments of {@link formatAriary}.
 * @returns The value, or `undefined`.
 *
 * @example
 * ```ts
 * tryFormatAriary(1500); // '1 500 Ar'
 * tryFormatAriary('abc'); // undefined
 * ```
 */
export function tryFormatAriary(
  ...args: Parameters<typeof formatAriary>
): ReturnType<typeof formatAriary> | undefined {
  return tryCall(() => formatAriary(...args));
}

/**
 * Like {@link formatFmg}, but returns the error instead of throwing it.
 *
 * @param args - The arguments of {@link formatFmg}.
 * @returns `{ success: true, data }` or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * safeFormatFmg(7500); // { success: true, data: '7 500 Fmg' }
 * safeFormatFmg('abc').success; // false
 * ```
 */
export function safeFormatFmg(
  ...args: Parameters<typeof formatFmg>
): SafeParseResult<ReturnType<typeof formatFmg>> {
  return safeCall(() => formatFmg(...args));
}

/**
 * Like {@link formatFmg}, but returns `undefined` instead of throwing.
 *
 * @param args - The arguments of {@link formatFmg}.
 * @returns The value, or `undefined`.
 *
 * @example
 * ```ts
 * tryFormatFmg(7500); // '7 500 Fmg'
 * tryFormatFmg('abc'); // undefined
 * ```
 */
export function tryFormatFmg(
  ...args: Parameters<typeof formatFmg>
): ReturnType<typeof formatFmg> | undefined {
  return tryCall(() => formatFmg(...args));
}

/**
 * Like {@link spellAriary}, but returns the error instead of throwing it.
 *
 * @param args - The arguments of {@link spellAriary}.
 * @returns `{ success: true, data }` or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * safeSpellAriary(1500); // { success: true, data: 'dimanjato sy arivo ariary' }
 * safeSpellAriary(-1).success; // false
 * ```
 */
export function safeSpellAriary(
  ...args: Parameters<typeof spellAriary>
): SafeParseResult<ReturnType<typeof spellAriary>> {
  return safeCall(() => spellAriary(...args));
}

/**
 * Like {@link spellAriary}, but returns `undefined` instead of throwing.
 *
 * @param args - The arguments of {@link spellAriary}.
 * @returns The value, or `undefined`.
 *
 * @example
 * ```ts
 * trySpellAriary(1500); // 'dimanjato sy arivo ariary'
 * trySpellAriary(-1); // undefined
 * ```
 */
export function trySpellAriary(
  ...args: Parameters<typeof spellAriary>
): ReturnType<typeof spellAriary> | undefined {
  return tryCall(() => spellAriary(...args));
}

/**
 * Like {@link fmgToAriary}, but returns the error instead of throwing it.
 *
 * @param args - The arguments of {@link fmgToAriary}.
 * @returns `{ success: true, data }` or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * safeFmgToAriary(7500); // { success: true, data: 1500 }
 * safeFmgToAriary(-5).success; // false
 * ```
 */
export function safeFmgToAriary(
  ...args: Parameters<typeof fmgToAriary>
): SafeParseResult<ReturnType<typeof fmgToAriary>> {
  return safeCall(() => fmgToAriary(...args));
}

/**
 * Like {@link fmgToAriary}, but returns `undefined` instead of throwing.
 *
 * @param args - The arguments of {@link fmgToAriary}.
 * @returns The value, or `undefined`.
 *
 * @example
 * ```ts
 * tryFmgToAriary(7500); // 1500
 * tryFmgToAriary(-5); // undefined
 * ```
 */
export function tryFmgToAriary(
  ...args: Parameters<typeof fmgToAriary>
): ReturnType<typeof fmgToAriary> | undefined {
  return tryCall(() => fmgToAriary(...args));
}

/**
 * Like {@link ariaryToFmg}, but returns the error instead of throwing it.
 *
 * @param args - The arguments of {@link ariaryToFmg}.
 * @returns `{ success: true, data }` or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * safeAriaryToFmg(1500); // { success: true, data: 7500 }
 * safeAriaryToFmg(-1).success; // false
 * ```
 */
export function safeAriaryToFmg(
  ...args: Parameters<typeof ariaryToFmg>
): SafeParseResult<ReturnType<typeof ariaryToFmg>> {
  return safeCall(() => ariaryToFmg(...args));
}

/**
 * Like {@link ariaryToFmg}, but returns `undefined` instead of throwing.
 *
 * @param args - The arguments of {@link ariaryToFmg}.
 * @returns The value, or `undefined`.
 *
 * @example
 * ```ts
 * tryAriaryToFmg(1500); // 7500
 * tryAriaryToFmg(-1); // undefined
 * ```
 */
export function tryAriaryToFmg(
  ...args: Parameters<typeof ariaryToFmg>
): ReturnType<typeof ariaryToFmg> | undefined {
  return tryCall(() => ariaryToFmg(...args));
}
