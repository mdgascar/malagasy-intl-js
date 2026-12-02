import { describe, expect, test } from 'vitest';
import { parseOrdinal, safeParseOrdinal, tryParseOrdinal } from '../src/index.ts';

const THIRD = 'fahatelo';
const THIRD_VALUE = 3;
const NOT_AN_ORDINAL = 'telo';
const WORDS_OPTION_TYPO: Record<string, string> = { ass: 'text' };

describe('tryParseOrdinal', () => {
  test('gives the number of an ordinal', () => {
    expect(tryParseOrdinal(THIRD)).toBe(THIRD_VALUE);
  });

  test('gives nothing for a cardinal', () => {
    expect(tryParseOrdinal(NOT_AN_ORDINAL)).toBeUndefined();
  });
});

describe('parseOrdinal options', () => {
  test('gives the exact digits as text on request', () => {
    expect(parseOrdinal(THIRD, { as: 'text' })).toBe(String(THIRD_VALUE));
  });

  test('throws INVALID_TYPE for an unknown option', () => {
    const result = safeParseOrdinal(THIRD, WORDS_OPTION_TYPO);
    expect(result.success).toBe(false);
    expect(!result.success && result.error.code).toBe('INVALID_TYPE');
  });

  test('throws INVALID_FORMAT for a cardinal', () => {
    expect(() => parseOrdinal(NOT_AN_ORDINAL)).toThrow(
      expect.objectContaining({ code: 'INVALID_FORMAT' }),
    );
  });
});
