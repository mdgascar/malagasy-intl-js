/**
 * The safe forms of this package's writing functions: `safe…` returns the value or the error,
 * `try…` returns the value or `undefined`. Neither throws.
 */
import { safeCall, tryCall, type SafeParseResult } from './generated/error-codes.ts';
import { spell } from './spell.ts';
import { spellOrdinal } from './ordinal.ts';

/**
 * Like {@link spell}, but returns the error instead of throwing it.
 *
 * @param args - The arguments of {@link spell}.
 * @returns `{ success: true, data }` or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * safeSpell(21); // { success: true, data: 'iraika amby roapolo' }
 * safeSpell(-1).success; // false
 * ```
 */
export function safeSpell(
  ...args: Parameters<typeof spell>
): SafeParseResult<ReturnType<typeof spell>> {
  return safeCall(() => spell(...args));
}

/**
 * Like {@link spell}, but returns `undefined` instead of throwing.
 *
 * @param args - The arguments of {@link spell}.
 * @returns The value, or `undefined`.
 *
 * @example
 * ```ts
 * trySpell(21); // 'iraika amby roapolo'
 * trySpell(-1); // undefined
 * ```
 */
export function trySpell(...args: Parameters<typeof spell>): ReturnType<typeof spell> | undefined {
  return tryCall(() => spell(...args));
}

/**
 * Like {@link spellOrdinal}, but returns the error instead of throwing it.
 *
 * @param args - The arguments of {@link spellOrdinal}.
 * @returns `{ success: true, data }` or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * safeSpellOrdinal(3); // { success: true, data: 'fahatelo' }
 * safeSpellOrdinal(0).success; // false
 * ```
 */
export function safeSpellOrdinal(
  ...args: Parameters<typeof spellOrdinal>
): SafeParseResult<ReturnType<typeof spellOrdinal>> {
  return safeCall(() => spellOrdinal(...args));
}

/**
 * Like {@link spellOrdinal}, but returns `undefined` instead of throwing.
 *
 * @param args - The arguments of {@link spellOrdinal}.
 * @returns The value, or `undefined`.
 *
 * @example
 * ```ts
 * trySpellOrdinal(3); // 'fahatelo'
 * trySpellOrdinal(0); // undefined
 * ```
 */
export function trySpellOrdinal(
  ...args: Parameters<typeof spellOrdinal>
): ReturnType<typeof spellOrdinal> | undefined {
  return tryCall(() => spellOrdinal(...args));
}
