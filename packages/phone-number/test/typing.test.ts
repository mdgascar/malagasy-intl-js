import { describe, expect, test } from 'vitest';
import { formatPhone, formatPhoneInput, parsePhone } from '../src/index.ts';

const LOCAL = '034 12 345 67';
const FOREIGN_START = '+33 1';
const FOREIGN_DIGITS = '+331';

describe('formatPhoneInput', () => {
  test('keeps the digits of a foreign prefix as typed', () => {
    expect(formatPhoneInput(FOREIGN_START)).toBe(FOREIGN_DIGITS);
  });
});

describe('formatPhone with a parsed number', () => {
  test('formats what parsePhone returned', () => {
    expect(formatPhone(parsePhone(LOCAL), 'national')).toBe(LOCAL);
  });
});
