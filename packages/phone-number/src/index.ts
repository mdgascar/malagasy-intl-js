/**
 * Madagascar (+261) phone numbers, mobile and fixed. Part of malagasy-intl by Mdgascar.
 *
 * @packageDocumentation
 */
export { formatPhone, type PhoneNumberFormat } from './format.ts';
export {
  isValidPhone,
  parsePhone,
  safeParsePhone,
  tryParsePhone,
  type PhoneArea,
  type PhoneLineType,
  type PhoneNumber,
} from './phone-number.ts';
export { OPERATOR_NAMES, type OperatorId } from './generated/numbering-plan.ts';
export {
  MalagasyIntlError,
  SPEC_VERSION,
  describeError,
  type ErrorCode,
  type MessageLocale,
  type SafeParseResult,
} from './generated/error-codes.ts';
export { safeFormatPhone, tryFormatPhone } from './safe-writers.ts';
export { formatPhoneInput } from './phone-input.ts';
