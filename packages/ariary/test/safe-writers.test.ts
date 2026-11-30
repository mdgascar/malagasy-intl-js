import { describe, expect, test } from 'vitest';
import {
  safeAriaryToFmg,
  safeFmgToAriary,
  safeFormatAriary,
  safeFormatFmg,
  safeSpellAriary,
  tryAriaryToFmg,
  tryFmgToAriary,
  tryFormatAriary,
  tryFormatFmg,
  trySpellAriary,
} from '../src/index.ts';
import { safeCall } from '../src/generated/error-codes.ts';

const FORMAT_ARIARY_INPUT = 1500;
const FORMAT_ARIARY_ARGS = [FORMAT_ARIARY_INPUT] as const;
const FORMAT_ARIARY_RESULT = '1\u00a0500\u00a0Ar';
const FORMAT_ARIARY_BAD_ARGS = ['abc'] as const;
const FORMAT_FMG_INPUT = 7500;
const FORMAT_FMG_ARGS = [FORMAT_FMG_INPUT] as const;
const FORMAT_FMG_RESULT = '7\u00a0500\u00a0Fmg';
const FORMAT_FMG_BAD_ARGS = ['abc'] as const;
const SPELL_ARIARY_INPUT = 1500;
const SPELL_ARIARY_ARGS = [SPELL_ARIARY_INPUT] as const;
const SPELL_ARIARY_RESULT = 'dimanjato sy arivo ariary';
const SPELL_ARIARY_BAD_INPUT = -1;
const SPELL_ARIARY_BAD_ARGS = [SPELL_ARIARY_BAD_INPUT] as const;
const FMG_TO_ARIARY_INPUT = 7500;
const FMG_TO_ARIARY_ARGS = [FMG_TO_ARIARY_INPUT] as const;
const FMG_TO_ARIARY_RESULT = 1500;
const FMG_TO_ARIARY_BAD_INPUT = -5;
const FMG_TO_ARIARY_BAD_ARGS = [FMG_TO_ARIARY_BAD_INPUT] as const;
const ARIARY_TO_FMG_INPUT = 1500;
const ARIARY_TO_FMG_ARGS = [ARIARY_TO_FMG_INPUT] as const;
const ARIARY_TO_FMG_RESULT = 7500;
const ARIARY_TO_FMG_BAD_INPUT = -1;
const ARIARY_TO_FMG_BAD_ARGS = [ARIARY_TO_FMG_BAD_INPUT] as const;

describe('safe and try forms of the writing functions', () => {
  test('safeFormatAriary and tryFormatAriary give the value', () => {
    expect(safeFormatAriary(...FORMAT_ARIARY_ARGS)).toEqual({
      success: true,
      data: FORMAT_ARIARY_RESULT,
    });
    expect(tryFormatAriary(...FORMAT_ARIARY_ARGS)).toEqual(FORMAT_ARIARY_RESULT);
  });

  test('safeFormatAriary returns the error and tryFormatAriary undefined, without throwing', () => {
    const result = safeFormatAriary(
      ...(FORMAT_ARIARY_BAD_ARGS as unknown as Parameters<typeof safeFormatAriary>),
    );
    expect(result.success).toBe(false);
    expect(
      tryFormatAriary(...(FORMAT_ARIARY_BAD_ARGS as unknown as Parameters<typeof tryFormatAriary>)),
    ).toBeUndefined();
  });

  test('safeFormatFmg and tryFormatFmg give the value', () => {
    expect(safeFormatFmg(...FORMAT_FMG_ARGS)).toEqual({ success: true, data: FORMAT_FMG_RESULT });
    expect(tryFormatFmg(...FORMAT_FMG_ARGS)).toEqual(FORMAT_FMG_RESULT);
  });

  test('safeFormatFmg returns the error and tryFormatFmg undefined, without throwing', () => {
    const result = safeFormatFmg(
      ...(FORMAT_FMG_BAD_ARGS as unknown as Parameters<typeof safeFormatFmg>),
    );
    expect(result.success).toBe(false);
    expect(
      tryFormatFmg(...(FORMAT_FMG_BAD_ARGS as unknown as Parameters<typeof tryFormatFmg>)),
    ).toBeUndefined();
  });

  test('safeSpellAriary and trySpellAriary give the value', () => {
    expect(safeSpellAriary(...SPELL_ARIARY_ARGS)).toEqual({
      success: true,
      data: SPELL_ARIARY_RESULT,
    });
    expect(trySpellAriary(...SPELL_ARIARY_ARGS)).toEqual(SPELL_ARIARY_RESULT);
  });

  test('safeSpellAriary returns the error and trySpellAriary undefined, without throwing', () => {
    const result = safeSpellAriary(
      ...(SPELL_ARIARY_BAD_ARGS as unknown as Parameters<typeof safeSpellAriary>),
    );
    expect(result.success).toBe(false);
    expect(
      trySpellAriary(...(SPELL_ARIARY_BAD_ARGS as unknown as Parameters<typeof trySpellAriary>)),
    ).toBeUndefined();
  });

  test('safeFmgToAriary and tryFmgToAriary give the value', () => {
    expect(safeFmgToAriary(...FMG_TO_ARIARY_ARGS)).toEqual({
      success: true,
      data: FMG_TO_ARIARY_RESULT,
    });
    expect(tryFmgToAriary(...FMG_TO_ARIARY_ARGS)).toEqual(FMG_TO_ARIARY_RESULT);
  });

  test('safeFmgToAriary returns the error and tryFmgToAriary undefined, without throwing', () => {
    const result = safeFmgToAriary(
      ...(FMG_TO_ARIARY_BAD_ARGS as unknown as Parameters<typeof safeFmgToAriary>),
    );
    expect(result.success).toBe(false);
    expect(
      tryFmgToAriary(...(FMG_TO_ARIARY_BAD_ARGS as unknown as Parameters<typeof tryFmgToAriary>)),
    ).toBeUndefined();
  });

  test('safeAriaryToFmg and tryAriaryToFmg give the value', () => {
    expect(safeAriaryToFmg(...ARIARY_TO_FMG_ARGS)).toEqual({
      success: true,
      data: ARIARY_TO_FMG_RESULT,
    });
    expect(tryAriaryToFmg(...ARIARY_TO_FMG_ARGS)).toEqual(ARIARY_TO_FMG_RESULT);
  });

  test('safeAriaryToFmg returns the error and tryAriaryToFmg undefined, without throwing', () => {
    const result = safeAriaryToFmg(
      ...(ARIARY_TO_FMG_BAD_ARGS as unknown as Parameters<typeof safeAriaryToFmg>),
    );
    expect(result.success).toBe(false);
    expect(
      tryAriaryToFmg(...(ARIARY_TO_FMG_BAD_ARGS as unknown as Parameters<typeof tryAriaryToFmg>)),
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
