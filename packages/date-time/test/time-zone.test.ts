import { describe, expect, test } from 'vitest';
import { formatDate, spellDateTime, spellTime, tryParseDateTime } from '../src/index.ts';

const AFTERNOON_UTC = '14:30Z';
const FIVE_THIRTY_PM = "amin'ny dimy ora sy telopolo minitra tolakandro";
const NO_SUCH_HOUR_IN_UTC = '25:00Z';
const ZONE_WITHOUT_TIME = '2026-11-23Z';
const LAST_MOMENT_OF_THE_LAST_YEAR = '9999-12-31T23:59:00Z';
const NOT_A_TIME_IN_UTC = 'abcZ';
const DATE_AND_TIME_TEXT = "23 Novambra 2026 amin'ny roa ora tolakandro";
const DATE_ALONE_TEXT = '23 Novambra 2026';
const AFTERNOON_HOUR = 14;
const DATE_WITH_BAD_TIME_TEXT = "23 Novambra 2026 amin'ny dimy ora sy dimy minitra";

describe('time zones are read in Madagascar time', () => {
  test('a time with a zone is said in Madagascar time', () => {
    expect(spellTime(AFTERNOON_UTC)).toBe(FIVE_THIRTY_PM);
  });

  test('a zone cannot rescue a time that does not exist', () => {
    expect(() => spellTime(NO_SUCH_HOUR_IN_UTC)).toThrow(
      expect.objectContaining({ code: 'INVALID_FORMAT' }),
    );
    expect(() => spellTime(NOT_A_TIME_IN_UTC)).toThrow(
      expect.objectContaining({ code: 'INVALID_FORMAT' }),
    );
  });

  test('a zone without a time is INVALID_FORMAT', () => {
    expect(() => formatDate(ZONE_WITHOUT_TIME)).toThrow(
      expect.objectContaining({ code: 'INVALID_FORMAT' }),
    );
  });

  test('a date pushed past year 9999 by the zone is OUT_OF_RANGE', () => {
    expect(() => formatDate(LAST_MOMENT_OF_THE_LAST_YEAR)).toThrow(
      expect.objectContaining({ code: 'OUT_OF_RANGE' }),
    );
    expect(() => spellDateTime(LAST_MOMENT_OF_THE_LAST_YEAR)).toThrow(
      expect.objectContaining({ code: 'OUT_OF_RANGE' }),
    );
  });
});

describe('tryParseDateTime', () => {
  test('gives the fields of a date and a time', () => {
    expect(tryParseDateTime(DATE_AND_TIME_TEXT)).toMatchObject({ hour: AFTERNOON_HOUR });
  });

  test('gives nothing for a date alone', () => {
    expect(tryParseDateTime(DATE_ALONE_TEXT)).toBeUndefined();
  });

  test('gives nothing for a time that is not spelled', () => {
    expect(tryParseDateTime(DATE_WITH_BAD_TIME_TEXT)).toBeUndefined();
  });
});
