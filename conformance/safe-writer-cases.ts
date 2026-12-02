/** The behaviour every `safe…` and `try…` form of a writing function shares. */
import { describe, expect, test } from 'vitest';

type Writer = (...args: never[]) => unknown;

/** One writing function with its two non-throwing forms, a good call and a bad call. */
export interface SafeWriterCase {
  readonly name: string;
  readonly safe: Writer;
  readonly attempt: Writer;
  readonly goodArgs: readonly unknown[];
  readonly expected: unknown;
  readonly badArgs: readonly unknown[];
}

function call(writer: Writer, args: readonly unknown[]): unknown {
  return writer(...(args as never[]));
}

/**
 * Registers the tests of the safe and try forms of each writing function.
 *
 * @param cases - The functions to check.
 */
export function describeSafeWriters(cases: readonly SafeWriterCase[]): void {
  describe.each(cases)('$name', ({ safe, attempt, goodArgs, expected, badArgs }) => {
    test('the safe form returns the value', () => {
      expect(call(safe, goodArgs)).toEqual({ success: true, data: expected });
    });

    test('the try form returns the value', () => {
      expect(call(attempt, goodArgs)).toEqual(expected);
    });

    test('the safe form returns the error instead of throwing', () => {
      expect(call(safe, badArgs)).toMatchObject({ success: false });
    });

    test('the try form returns undefined instead of throwing', () => {
      expect(call(attempt, badArgs)).toBeUndefined();
    });
  });
}
