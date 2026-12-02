import { describe, expect, test } from 'vitest';
import { spell, spellOrdinal } from '../src/index.ts';

const TWENTY_ONE = 21;
const TWENTY_ONE_IN_WORDS = 'iraika amby roapolo';
const TWENTY_ONE_ORDINAL = 'fahiraika amby roapolo';
const BEYOND_SAFE_INTEGER = BigInt(Number.MAX_SAFE_INTEGER) * BigInt(Number.MAX_SAFE_INTEGER);
const ABOVE_ZERO = BigInt(TWENTY_ONE);
const BELOW_ZERO = -BigInt(1);

describe('bigint input', () => {
  test('spell reads the same words as for the number', () => {
    expect(spell(ABOVE_ZERO)).toBe(TWENTY_ONE_IN_WORDS);
    expect(spell(ABOVE_ZERO)).toBe(spell(TWENTY_ONE));
  });

  test('spell reads a bigint beyond Number.MAX_SAFE_INTEGER exactly', () => {
    expect(spell(BEYOND_SAFE_INTEGER)).toBe(spell(BEYOND_SAFE_INTEGER.toString()));
  });

  test('spellOrdinal reads a bigint', () => {
    expect(spellOrdinal(ABOVE_ZERO)).toBe(TWENTY_ONE_ORDINAL);
  });

  test('a negative bigint is OUT_OF_RANGE, like a negative number', () => {
    expect(() => spell(BELOW_ZERO)).toThrow(expect.objectContaining({ code: 'OUT_OF_RANGE' }));
  });
});
