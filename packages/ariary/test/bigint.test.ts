import { describe, expect, test } from 'vitest';
import { formatAriary, formatFmg, spellAriary } from '../src/index.ts';

const AMOUNT = 1500;
const AMOUNT_FORMATTED = '1 500 Ar';
const FRANCS = 7500;
const BEYOND_SAFE_INTEGER = BigInt(Number.MAX_SAFE_INTEGER) * BigInt(Number.MAX_SAFE_INTEGER);
const BELOW_ZERO = -BigInt(AMOUNT);

describe('bigint input', () => {
  test('formatAriary writes the same text as for the number', () => {
    expect(formatAriary(BigInt(AMOUNT))).toBe(AMOUNT_FORMATTED);
  });

  test('formatAriary writes a bigint beyond Number.MAX_SAFE_INTEGER exactly', () => {
    expect(formatAriary(BEYOND_SAFE_INTEGER)).toBe(formatAriary(BEYOND_SAFE_INTEGER.toString()));
  });

  test('formatAriary writes a negative bigint with a minus sign', () => {
    expect(formatAriary(BELOW_ZERO)).toBe(formatAriary(-AMOUNT));
  });

  test('formatFmg and spellAriary read a bigint', () => {
    expect(formatFmg(BigInt(FRANCS))).toBe(formatFmg(FRANCS));
    expect(spellAriary(BigInt(AMOUNT))).toBe(spellAriary(AMOUNT));
  });

  test('spellAriary refuses a negative bigint, like a negative number', () => {
    expect(() => spellAriary(BELOW_ZERO)).toThrow(
      expect.objectContaining({ code: 'OUT_OF_RANGE' }),
    );
  });
});
