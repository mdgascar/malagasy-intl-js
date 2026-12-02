import { describe, expect, test } from 'vitest';
import { MalagasyIntlError, createMalagasy } from '../src/index.ts';

const TWENTY_ONE = 21;
const TWENTY_ONE_IN_WORDS = 'iraika amby roapolo';
const THIRTY_MILLION = 30_000_000;
const THIRTY_MILLION_TRADITIONAL = 'telo safatsiroa';
const THIRD = 3;
const THIRD_IN_WORDS = 'fahatelo';
const AMOUNT = 1500;
const AMOUNT_TEXT = '1 500 Ar';
const AMOUNT_TEXT_SYMBOL_FIRST = 'Ar 1 500';
const NATIONAL_PHONE = '0341234567';
const NATIONAL_FORMATTED = '034 12 345 67';
const INTERNATIONAL_FORMATTED = '+261 34 12 345 67';
const DATE_TEXT = '2026-11-23';
const DATE_IN_WORDS = '23 Novambra 2026';
const TIME_TEXT = '14:30';
const TIME_IN_WORDS = "amin'ny roa ora sy telopolo minitra tolakandro";
const DATE_TIME_TEXT = '2026-11-23T14:30';
const NUMERIC_DATE = '23/11/2026';
const DATE_TIME_IN_WORDS = `${DATE_IN_WORDS} ${TIME_IN_WORDS}`;
const TYPED_PHONE = '0341234';
const TYPED_PHONE_GROUPED = '034 12 34';
const TYPED_AMOUNT = '1500';
const TYPED_AMOUNT_GROUPED = '1\u00a0500';
const TYPO_SETTINGS: Record<string, string> = { sytem: 'standard' };
const FRENCH_FORMAT_MESSAGE = "Cette valeur n'est pas écrite dans un format lisible.";

describe('createMalagasy with no settings', () => {
  const mg = createMalagasy();

  test('writes words, ordinals, money, phone, date, time and date-time the Malagasy way', () => {
    expect(mg.words(TWENTY_ONE)).toBe(TWENTY_ONE_IN_WORDS);
    expect(mg.ordinal(THIRD)).toBe(THIRD_IN_WORDS);
    expect(mg.money(AMOUNT)).toBe(AMOUNT_TEXT);
    expect(mg.phone(NATIONAL_PHONE)).toBe(NATIONAL_FORMATTED);
    expect(mg.date(DATE_TEXT)).toBe(DATE_IN_WORDS);
    expect(mg.time(TIME_TEXT)).toBe(TIME_IN_WORDS);
    expect(mg.dateTime(DATE_TIME_TEXT)).toBe(DATE_TIME_IN_WORDS);
  });

  test('describes an error for the end user in English and French', () => {
    expect(mg.error('INVALID_FORMAT')).toBe('This value is not written in a format we can read.');
    expect(mg.error({ code: 'INVALID_FORMAT' }, 'fr')).toBe(FRENCH_FORMAT_MESSAGE);
  });
});

test('groups fields while the user types', () => {
  const mg = createMalagasy();
  expect(mg.phoneInput(TYPED_PHONE)).toBe(TYPED_PHONE_GROUPED);
  expect(mg.amountInput(TYPED_AMOUNT)).toBe(TYPED_AMOUNT_GROUPED);
});

describe('createMalagasy with settings', () => {
  test('uses the traditional system for words and ordinals', () => {
    expect(createMalagasy({ system: 'traditional' }).words(THIRTY_MILLION)).toBe(
      THIRTY_MILLION_TRADITIONAL,
    );
  });

  test('uses the money layout', () => {
    expect(createMalagasy({ ariary: { symbolPosition: 'before' } }).money(AMOUNT)).toBe(
      AMOUNT_TEXT_SYMBOL_FIRST,
    );
  });

  test('uses the phone format', () => {
    expect(createMalagasy({ phoneFormat: 'international' }).phone(NATIONAL_PHONE)).toBe(
      INTERNATIONAL_FORMATTED,
    );
  });

  test('uses the date style', () => {
    expect(createMalagasy({ dateStyle: 'numeric' }).date(DATE_TEXT)).toBe(NUMERIC_DATE);
  });

  test('refuses a setting that does not exist', () => {
    expect(() => createMalagasy(TYPO_SETTINGS)).toThrow(MalagasyIntlError);
  });
});
