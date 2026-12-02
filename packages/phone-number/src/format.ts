import { COUNTRY_CODE, GROUPING, TRUNK_PREFIX } from './generated/numbering-plan.ts';
import { MalagasyIntlError } from './generated/error-codes.ts';
import { parsePhone, type PhoneNumber } from './phone-number.ts';

/**
 * How {@link formatPhone} writes a number.
 *
 * - `e164`: `+261341234567`
 * - `international`: `+261 34 12 345 67`
 * - `national`: `034 12 345 67`
 *
 * @example
 * ```ts
 * const format: PhoneNumberFormat = 'national';
 * ```
 */
export type PhoneNumberFormat = 'e164' | 'international' | 'national';

const PHONE_NUMBER_FORMATS: readonly PhoneNumberFormat[] = ['e164', 'international', 'national'];

const GROUP_BOUNDS = GROUPING.reduce<readonly (readonly [number, number])[]>((bounds, size) => {
  const start = bounds.at(-1)?.[1] ?? 0;
  return [...bounds, [start, start + size]];
}, []);

/**
 * @internal The national digits in the groups of the numbering plan.
 *
 * @param nationalNumber - Digits without the 0 or the country code.
 * @returns The digits separated by spaces.
 */
export function groupDigits(nationalNumber: string): string {
  return GROUP_BOUNDS.map(([start, end]) => nationalNumber.slice(start, end))
    .filter((group) => group !== '')
    .join(' ');
}

const FORMATTERS: Readonly<Record<PhoneNumberFormat, (nationalNumber: string) => string>> = {
  e164: (nationalNumber) => `+${COUNTRY_CODE}${nationalNumber}`,
  international: (nationalNumber) => `+${COUNTRY_CODE} ${groupDigits(nationalNumber)}`,
  national: (nationalNumber) => `${TRUNK_PREFIX}${groupDigits(nationalNumber)}`,
};

function isPhoneNumberFormat(value: unknown): value is PhoneNumberFormat {
  return PHONE_NUMBER_FORMATS.some((format) => format === value);
}

/**
 * Writes a Malagasy mobile number in a standard form.
 *
 * @param input - The number in any spelling accepted by {@link parsePhone}.
 * @param format - `'e164'`, `'international'` or `'national'`.
 * @returns The formatted number.
 * @throws {@link MalagasyIntlError} `INVALID_TYPE` for an unknown format, plus every error of
 *   {@link parsePhone}.
 *
 * @example
 * ```ts
 * formatPhone('+261341234567', 'national'); // '034 12 345 67'
 * formatPhone('034 12 345 67', 'international'); // '+261 34 12 345 67'
 * ```
 */
export function formatPhone(
  input: string | number | PhoneNumber,
  format: PhoneNumberFormat,
): string {
  if (!isPhoneNumberFormat(format)) {
    throw new MalagasyIntlError(
      'INVALID_TYPE',
      `Format must be one of: ${PHONE_NUMBER_FORMATS.join(', ')}.`,
    );
  }
  return FORMATTERS[format](parsePhone(input).nationalNumber);
}
