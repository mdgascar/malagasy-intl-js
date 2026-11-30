import { describe, expect, test } from 'vitest';
import { safeSpell, safeSpellOrdinal, trySpell, trySpellOrdinal } from '../src/index.ts';
import { safeCall } from '../src/generated/error-codes.ts';

const SPELL_INPUT = 21;
const SPELL_ARGS = [SPELL_INPUT] as const;
const SPELL_RESULT = 'iraika amby roapolo';
const SPELL_BAD_INPUT = -1;
const SPELL_BAD_ARGS = [SPELL_BAD_INPUT] as const;
const SPELL_ORDINAL_INPUT = 3;
const SPELL_ORDINAL_ARGS = [SPELL_ORDINAL_INPUT] as const;
const SPELL_ORDINAL_RESULT = 'fahatelo';
const SPELL_ORDINAL_BAD_INPUT = 0;
const SPELL_ORDINAL_BAD_ARGS = [SPELL_ORDINAL_BAD_INPUT] as const;

describe('safe and try forms of the writing functions', () => {
  test('safeSpell and trySpell give the value', () => {
    expect(safeSpell(...SPELL_ARGS)).toEqual({ success: true, data: SPELL_RESULT });
    expect(trySpell(...SPELL_ARGS)).toEqual(SPELL_RESULT);
  });

  test('safeSpell returns the error and trySpell undefined, without throwing', () => {
    const result = safeSpell(...(SPELL_BAD_ARGS as unknown as Parameters<typeof safeSpell>));
    expect(result.success).toBe(false);
    expect(trySpell(...(SPELL_BAD_ARGS as unknown as Parameters<typeof trySpell>))).toBeUndefined();
  });

  test('safeSpellOrdinal and trySpellOrdinal give the value', () => {
    expect(safeSpellOrdinal(...SPELL_ORDINAL_ARGS)).toEqual({
      success: true,
      data: SPELL_ORDINAL_RESULT,
    });
    expect(trySpellOrdinal(...SPELL_ORDINAL_ARGS)).toEqual(SPELL_ORDINAL_RESULT);
  });

  test('safeSpellOrdinal returns the error and trySpellOrdinal undefined, without throwing', () => {
    const result = safeSpellOrdinal(
      ...(SPELL_ORDINAL_BAD_ARGS as unknown as Parameters<typeof safeSpellOrdinal>),
    );
    expect(result.success).toBe(false);
    expect(
      trySpellOrdinal(...(SPELL_ORDINAL_BAD_ARGS as unknown as Parameters<typeof trySpellOrdinal>)),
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
