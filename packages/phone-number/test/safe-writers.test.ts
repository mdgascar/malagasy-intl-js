import { describe, expect, test } from 'vitest';
import { safeFormatPhone, tryFormatPhone } from '../src/index.ts';
import { safeCall } from '../src/generated/error-codes.ts';

const FORMAT_PHONE_ARGS = ['0341234567', 'national'] as const;
const FORMAT_PHONE_RESULT = '034 12 345 67';
const FORMAT_PHONE_BAD_ARGS = ['031 12 345 67', 'national'] as const;

describe('safe and try forms of the writing functions', () => {
  test('safeFormatPhone and tryFormatPhone give the value', () => {
    expect(safeFormatPhone(...FORMAT_PHONE_ARGS)).toEqual({
      success: true,
      data: FORMAT_PHONE_RESULT,
    });
    expect(tryFormatPhone(...FORMAT_PHONE_ARGS)).toEqual(FORMAT_PHONE_RESULT);
  });

  test('safeFormatPhone returns the error and tryFormatPhone undefined, without throwing', () => {
    const result = safeFormatPhone(
      ...(FORMAT_PHONE_BAD_ARGS as unknown as Parameters<typeof safeFormatPhone>),
    );
    expect(result.success).toBe(false);
    expect(
      tryFormatPhone(...(FORMAT_PHONE_BAD_ARGS as unknown as Parameters<typeof tryFormatPhone>)),
    ).toBeUndefined();
  });

  test('an error that is not a malagasy-intl error is thrown again', () => {
    expect(() =>
      safeCall(() => {
        throw new TypeError('bug');
      }),
    ).toThrow(TypeError);
  });
});
