import {
  AREAS,
  COUNTRY_CODE,
  FIXED_ZONE_DIGITS,
  FIXED_ZONE_PREFIX,
  OPERATOR_BY_PREFIX,
  OPERATOR_PREFIX_LENGTH,
  type OperatorId,
} from './generated/numbering-plan.ts';
import { failWith, type SafeParseResult } from './generated/error-codes.ts';
import { readNationalNumber } from './read-national-number.ts';

declare const phoneNumberBrand: unique symbol;

/**
 * What kind of line a number reaches: `mobile` (codes 3x) or `fixed` (codes 2x).
 *
 * @example
 * ```ts
 * const type: PhoneLineType = 'fixed';
 * ```
 */
export type PhoneLineType = 'mobile' | 'fixed';

/**
 * The town of a geographic fixed number, as the national numbering plan lists it.
 *
 * @example
 * ```ts
 * const area: PhoneArea = { name: 'Toamasina', province: 'Toamasina' };
 * ```
 */
export interface PhoneArea {
  /** Town, e.g. `Toamasina`. */
  readonly name: string;
  /** Former province, e.g. `Toamasina`. */
  readonly province: string;
}

const NOT_TEXT_MESSAGE = 'Expected the number as a string, or a whole number of digits.';
const UNASSIGNED_PREFIX_MESSAGE = 'The prefix is not assigned to a Malagasy operator.';
const FIXED_ZONES: ReadonlySet<string> = new Set(FIXED_ZONE_DIGITS);

/**
 * A Malagasy phone number, mobile or fixed, that passed validation. Create it with {@link parsePhone}.
 *
 * @example
 * ```ts
 * const phone: PhoneNumber = parsePhone('034 12 345 67');
 * phone.e164; // '+261341234567'
 * ```
 */
export interface PhoneNumber {
  /** The number in E.164 form, for storage and APIs: `+261341234567`. */
  readonly e164: string;
  /** The 9 digits after the country code: `341234567`. */
  readonly nationalNumber: string;
  /** The operator that holds the number's prefix. */
  readonly operator: OperatorId;
  /** `mobile` or `fixed`. */
  readonly type: PhoneLineType;
  /** The town of a geographic fixed number, or `null` (mobile, VSAT, or an unlisted town). */
  readonly area: PhoneArea | null;
  /** Marks values that went through validation; it does not exist at runtime. */
  readonly [phoneNumberBrand]: true;
}

function findArea(nationalNumber: string): PhoneArea | null {
  const area = AREAS.find((entry) => nationalNumber.startsWith(entry.prefix));
  return area === undefined ? null : { name: area.name, province: area.province };
}

/** Whether a value is a number that `parsePhone` already returned. */
function isParsedPhone(input: unknown): input is PhoneNumber {
  return (
    typeof input === 'object' &&
    input !== null &&
    typeof (input as { e164?: unknown }).e164 === 'string'
  );
}

/** The text of a phone input: a string as it is, a whole number as its digits, else nothing. */
function phoneTextOf(input: unknown): string | undefined {
  if (typeof input === 'string') return input;
  if (isParsedPhone(input)) return input.e164;
  return typeof input === 'number' && Number.isSafeInteger(input) && input >= 0
    ? String(input)
    : undefined;
}

/** The operator, line type and town of a valid national number, or `UNKNOWN_OPERATOR`. */
function describeNationalNumber(nationalNumber: string): SafeParseResult<PhoneNumber> {
  const prefix = nationalNumber.slice(0, OPERATOR_PREFIX_LENGTH);
  const holder = OPERATOR_BY_PREFIX.get(prefix);
  const zone = nationalNumber.charAt(OPERATOR_PREFIX_LENGTH);
  if (holder === undefined || (prefix === FIXED_ZONE_PREFIX && !FIXED_ZONES.has(zone))) {
    return failWith('UNKNOWN_OPERATOR', UNASSIGNED_PREFIX_MESSAGE);
  }
  const phone = {
    e164: `+${COUNTRY_CODE}${nationalNumber}`,
    nationalNumber,
    operator: holder.operator,
    type: holder.type,
    area: findArea(nationalNumber),
  };
  return { success: true, data: phone as PhoneNumber };
}

/**
 * Reads a Malagasy phone number, mobile or fixed, without throwing.
 *
 * @param input - The number as typed by a user, in any accepted spelling.
 * @returns `{ success: true, data }` with the {@link PhoneNumber}, or `{ success: false, error }`.
 *
 * @example
 * ```ts
 * const result = safeParsePhone('+261 34 12 345 67');
 * if (result.success) result.data.operator; // 'yas'
 * ```
 */
export function safeParsePhone(input: unknown): SafeParseResult<PhoneNumber> {
  const text = phoneTextOf(input);
  if (text === undefined) {
    return failWith('INVALID_TYPE', NOT_TEXT_MESSAGE);
  }
  const national = readNationalNumber(text);
  return national.success ? describeNationalNumber(national.data) : national;
}

/**
 * Reads a Malagasy phone number, mobile or fixed, written in any common way.
 *
 * Accepts `034 12 345 67`, `+261 34 12 345 67`, `00261…`, `261…` and `34 12 345 67`;
 * spaces, dashes, dots and parentheses are ignored.
 *
 * @param input - The number as typed by a user.
 * @returns The validated {@link PhoneNumber}.
 * @throws {@link MalagasyIntlError} `INVALID_TYPE` for anything but text or a whole number, `INVALID_FORMAT` for text that is
 *   not a Malagasy number, `UNKNOWN_OPERATOR` for an unassigned prefix.
 *
 * @example
 * ```ts
 * parsePhone('034 12 345 67');
 * // { e164: '+261341234567', nationalNumber: '341234567', operator: 'yas', type: 'mobile', area: null }
 * parsePhone('020 53 123 45').area; // { name: 'Toamasina', province: 'Toamasina' }
 * ```
 */
export function parsePhone(input: string | number | PhoneNumber): PhoneNumber {
  const result = safeParsePhone(input);
  if (!result.success) throw result.error;
  return result.data;
}

/**
 * Reads a Malagasy phone number, or gives `undefined` instead of throwing.
 *
 * Use {@link safeParsePhone} when you need to know why the input was rejected.
 *
 * @param input - The number as typed by a user, in any accepted spelling.
 * @returns The {@link PhoneNumber}, or `undefined` when {@link parsePhone} would throw.
 *
 * @example
 * ```ts
 * tryParsePhone('034 12 345 67')?.operator; // 'yas'
 * tryParsePhone('031 12 345 67'); // undefined
 * ```
 */
export function tryParsePhone(input: unknown): PhoneNumber | undefined {
  const result = safeParsePhone(input);
  return result.success ? result.data : undefined;
}

/**
 * Tells whether the input is a valid Malagasy phone number, mobile or fixed. Never throws.
 *
 * @param input - Any value.
 * @returns `true` when {@link parsePhone} would succeed.
 *
 * @example
 * ```ts
 * isValidPhone('034 12 345 67'); // true
 * isValidPhone('031 12 345 67'); // false
 * ```
 */
export function isValidPhone(input: unknown): boolean {
  return safeParsePhone(input).success;
}
