import {
  MalagasyIntlError,
  type ErrorCode,
  type SafeParseResult,
} from './generated/error-codes.ts';

/**
 * A rejected parse carrying its spec error code.
 *
 * @param code - The spec error code.
 * @param message - What was wrong with the input.
 * @returns `{ success: false, error }`.
 *
 * @example
 * ```ts
 * failWith('INVALID_FORMAT', 'Expected a number.'); // { success: false, error: MalagasyIntlError }
 * ```
 */
export function failWith(code: ErrorCode, message: string): SafeParseResult<never> {
  return { success: false, error: new MalagasyIntlError(code, message) };
}
