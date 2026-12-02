import { describe, expect, test } from 'vitest';
import { spellDateTime } from '../src/index.ts';

const YEAR = 2026;
const NOVEMBER = 11;
const DAY = 23;
const AFTERNOON_HOUR = 14;
const HALF_HOUR = 30;
const EXPECTED = "23 Novambra 2026 amin'ny roa ora sy telopolo minitra tolakandro";

describe('spellDateTime', () => {
  test('reads a Date in its local date and time', () => {
    const date = new Date(YEAR, NOVEMBER - 1, DAY, AFTERNOON_HOUR, HALF_HOUR);
    expect(spellDateTime(date)).toBe(EXPECTED);
  });
});
