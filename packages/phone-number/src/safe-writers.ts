/**
 * The safe forms of this package's writing functions: `safe…` returns the value or the error,
 * `try…` returns the value or `undefined`. Neither throws.
 */
import { safeCall, tryCall, type SafeParseResult } from './generated/error-codes.ts';
import { formatPhone } from './format.ts';

/**
 * Like {@link formatPhone}, but returns the error instead of throwing it.
 *
 * @param args - The arguments of {@link formatPhone}.
 * @returns `{ success: true, data }` or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * safeFormatPhone('0341234567', 'international'); // { success: true, data: '+261 34 12 345 67' }
 * safeFormatPhone('031 12 345 67', 'national').success; // false
 * ```
 */
export function safeFormatPhone(
  ...args: Parameters<typeof formatPhone>
): SafeParseResult<ReturnType<typeof formatPhone>> {
  return safeCall(() => formatPhone(...args));
}

/**
 * Like {@link formatPhone}, but returns `undefined` instead of throwing.
 *
 * @param args - The arguments of {@link formatPhone}.
 * @returns The value, or `undefined`.
 *
 * @example
 * ```ts
 * tryFormatPhone('0341234567', 'international'); // '+261 34 12 345 67'
 * tryFormatPhone('031 12 345 67', 'national'); // undefined
 * ```
 */
export function tryFormatPhone(
  ...args: Parameters<typeof formatPhone>
): ReturnType<typeof formatPhone> | undefined {
  return tryCall(() => formatPhone(...args));
}
