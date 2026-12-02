import { describe, expect, test } from 'vitest';
import {
  safeFormatDate,
  safeMonthName,
  safeSpellDateTime,
  safeSpellTime,
  safeWeekdayName,
  tryFormatDate,
  tryMonthName,
  trySpellDateTime,
  trySpellTime,
  tryWeekdayName,
} from '../src/index.ts';
import { safeCall } from '../src/generated/error-codes.ts';

const FORMAT_DATE_ARGS = ['2026-11-23'] as const;
const FORMAT_DATE_RESULT = '23 Novambra 2026';
const FORMAT_DATE_BAD_ARGS = ['2026-02-30'] as const;
const MONTH_NAME_INPUT = 11;
const MONTH_NAME_ARGS = [MONTH_NAME_INPUT] as const;
const MONTH_NAME_RESULT = 'Novambra';
const MONTH_NAME_BAD_INPUT = 13;
const MONTH_NAME_BAD_ARGS = [MONTH_NAME_BAD_INPUT] as const;
const WEEKDAY_NAME_INPUT = 1;
const WEEKDAY_NAME_ARGS = [WEEKDAY_NAME_INPUT] as const;
const WEEKDAY_NAME_RESULT = 'Alatsinainy';
const WEEKDAY_NAME_BAD_INPUT = 8;
const WEEKDAY_NAME_BAD_ARGS = [WEEKDAY_NAME_BAD_INPUT] as const;
const SPELL_TIME_ARGS = ['14:30'] as const;
const SPELL_TIME_RESULT = "amin'ny roa ora sy telopolo minitra tolakandro";
const SPELL_TIME_BAD_ARGS = ['25:00'] as const;
const SPELL_DATE_TIME_ARGS = ['2026-11-23T14:30'] as const;
const SPELL_DATE_TIME_RESULT = "23 Novambra 2026 amin'ny roa ora sy telopolo minitra tolakandro";
const SPELL_DATE_TIME_BAD_ARGS = ['2026-11-23'] as const;

describe('safe and try forms of the writing functions', () => {
  test('safeFormatDate and tryFormatDate give the value', () => {
    expect(safeFormatDate(...FORMAT_DATE_ARGS)).toEqual({
      success: true,
      data: FORMAT_DATE_RESULT,
    });
    expect(tryFormatDate(...FORMAT_DATE_ARGS)).toEqual(FORMAT_DATE_RESULT);
  });

  test('safeFormatDate returns the error and tryFormatDate undefined, without throwing', () => {
    const result = safeFormatDate(
      ...(FORMAT_DATE_BAD_ARGS as unknown as Parameters<typeof safeFormatDate>),
    );
    expect(result.success).toBe(false);
    expect(
      tryFormatDate(...(FORMAT_DATE_BAD_ARGS as unknown as Parameters<typeof tryFormatDate>)),
    ).toBeUndefined();
  });

  test('safeMonthName and tryMonthName give the value', () => {
    expect(safeMonthName(...MONTH_NAME_ARGS)).toEqual({ success: true, data: MONTH_NAME_RESULT });
    expect(tryMonthName(...MONTH_NAME_ARGS)).toEqual(MONTH_NAME_RESULT);
  });

  test('safeMonthName returns the error and tryMonthName undefined, without throwing', () => {
    const result = safeMonthName(
      ...(MONTH_NAME_BAD_ARGS as unknown as Parameters<typeof safeMonthName>),
    );
    expect(result.success).toBe(false);
    expect(
      tryMonthName(...(MONTH_NAME_BAD_ARGS as unknown as Parameters<typeof tryMonthName>)),
    ).toBeUndefined();
  });

  test('safeWeekdayName and tryWeekdayName give the value', () => {
    expect(safeWeekdayName(...WEEKDAY_NAME_ARGS)).toEqual({
      success: true,
      data: WEEKDAY_NAME_RESULT,
    });
    expect(tryWeekdayName(...WEEKDAY_NAME_ARGS)).toEqual(WEEKDAY_NAME_RESULT);
  });

  test('safeWeekdayName returns the error and tryWeekdayName undefined, without throwing', () => {
    const result = safeWeekdayName(
      ...(WEEKDAY_NAME_BAD_ARGS as unknown as Parameters<typeof safeWeekdayName>),
    );
    expect(result.success).toBe(false);
    expect(
      tryWeekdayName(...(WEEKDAY_NAME_BAD_ARGS as unknown as Parameters<typeof tryWeekdayName>)),
    ).toBeUndefined();
  });

  test('safeSpellTime and trySpellTime give the value', () => {
    expect(safeSpellTime(...SPELL_TIME_ARGS)).toEqual({ success: true, data: SPELL_TIME_RESULT });
    expect(trySpellTime(...SPELL_TIME_ARGS)).toEqual(SPELL_TIME_RESULT);
  });

  test('safeSpellTime returns the error and trySpellTime undefined, without throwing', () => {
    const result = safeSpellTime(
      ...(SPELL_TIME_BAD_ARGS as unknown as Parameters<typeof safeSpellTime>),
    );
    expect(result.success).toBe(false);
    expect(
      trySpellTime(...(SPELL_TIME_BAD_ARGS as unknown as Parameters<typeof trySpellTime>)),
    ).toBeUndefined();
  });

  test('safeSpellDateTime and trySpellDateTime give the value', () => {
    expect(safeSpellDateTime(...SPELL_DATE_TIME_ARGS)).toEqual({
      success: true,
      data: SPELL_DATE_TIME_RESULT,
    });
    expect(trySpellDateTime(...SPELL_DATE_TIME_ARGS)).toEqual(SPELL_DATE_TIME_RESULT);
  });

  test('safeSpellDateTime returns the error and trySpellDateTime undefined, without throwing', () => {
    const result = safeSpellDateTime(
      ...(SPELL_DATE_TIME_BAD_ARGS as unknown as Parameters<typeof safeSpellDateTime>),
    );
    expect(result.success).toBe(false);
    expect(
      trySpellDateTime(
        ...(SPELL_DATE_TIME_BAD_ARGS as unknown as Parameters<typeof trySpellDateTime>),
      ),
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
