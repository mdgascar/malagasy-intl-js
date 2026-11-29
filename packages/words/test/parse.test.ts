import fc from 'fast-check';
import { describe, expect, test } from 'vitest';
import { parseWords, safeParseWords, spell, tryParseWords } from '../src/index.ts';

const TWO_THOUSAND = 2000;
/** Past the 4096-character limit. */
const TOO_LONG_REPEATS = 1100;
const TOO_LONG = 'roa '.repeat(TOO_LONG_REPEATS);
/** Both 25 000 000 000 000 000 and 20 000 005 000 000 000 are written so (spec rule 15). */
const TOO_LARGE_WORDS = 'dimy amby roapolo tapitrisa lavitrisa';
/** 30 digits: exact as text, more than any number holds. */
const PRECISE_TEXT = '999999999999999.123456789012345';
const SYSTEMS = ['standard', 'traditional'] as const;
/** Spec rule 15: parseWords reads up to 15 digits before and after faingo. */
const LARGEST_READ = 999_999_999_999_999;
/** Amounts with cents: up to a million, two decimals. */
const CENTS_PER_UNIT = 100;
const LARGEST_CENTS = 100_000_000;

const readableNumbers = fc.oneof(
  fc.integer({ min: 0, max: LARGEST_READ }),
  fc.integer({ min: 0, max: LARGEST_CENTS }).map((cents) => cents / CENTS_PER_UNIT),
);

describe('parseWords', () => {
  test('reads back every number spell writes, in both systems', () => {
    fc.assert(
      fc.property(readableNumbers, fc.constantFrom(...SYSTEMS), (value, system) => {
        expect(parseWords(spell(value, { system }))).toBe(value);
      }),
    );
  });

  test('gives the exact digits as text', () => {
    expect(parseWords(spell(PRECISE_TEXT), { as: 'text' })).toBe(PRECISE_TEXT);
  });

  test('throws PRECISION_LOSS instead of rounding', () => {
    expect(() => parseWords(spell(PRECISE_TEXT))).toThrow(
      expect.objectContaining({ code: 'PRECISION_LOSS' }),
    );
  });

  test('throws OUT_OF_RANGE above 15 digits, where two numbers may share the words', () => {
    expect(() => parseWords(TOO_LARGE_WORDS)).toThrow(
      expect.objectContaining({ code: 'OUT_OF_RANGE' }),
    );
  });

  test.each([
    ['two decimal words', 'iray faingo roa faingo telo'],
    ['only zeros after faingo', 'iray faingo aotra'],
    ['a joiner at the end', 'roa amby'],
    ['a group without its count', 'roa sy amby arivo'],
  ])('rejects %s with INVALID_FORMAT', (_name, words) => {
    expect(() => parseWords(words)).toThrow(expect.objectContaining({ code: 'INVALID_FORMAT' }));
  });

  test('rejects text longer than the limit', () => {
    expect(() => parseWords(TOO_LONG)).toThrow(expect.objectContaining({ code: 'INVALID_FORMAT' }));
  });

  test.each([null, { as: 'bigint' }, { system: 'standard' }])(
    'rejects options %j with INVALID_TYPE',
    (options) => {
      expect(() => parseWords('roa', options as never)).toThrow(
        expect.objectContaining({ code: 'INVALID_TYPE' }),
      );
    },
  );
});

describe('safeParseWords and tryParseWords', () => {
  test('return the value without throwing', () => {
    expect(safeParseWords('roa arivo')).toEqual({ success: true, data: TWO_THOUSAND });
    expect(tryParseWords('roa arivo')).toBe(TWO_THOUSAND);
  });

  test('tryParseWords gives undefined for words it cannot read', () => {
    expect(tryParseWords('roa sy')).toBeUndefined();
  });
});
