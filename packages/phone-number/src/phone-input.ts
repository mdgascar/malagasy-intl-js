/**
 * Typing in a phone field (rule 6): the text typed so far, grouped as `formatPhone` groups it.
 */
import { COUNTRY_CODE, GROUPING, TRUNK_PREFIX } from './generated/numbering-plan.ts';
import { groupDigits } from './format.ts';

const NOT_A_DIGIT = /\D/g;
const INTERNATIONAL_MARK = '+';
const NATIONAL_NUMBER_LENGTH = GROUPING.reduce((total, size) => total + size, 0);

/** The grouped national digits, at most nine of them. */
function nationalGroups(digits: string): string {
  return groupDigits(digits.slice(0, NATIONAL_NUMBER_LENGTH));
}

/**
 * Formats the text of a phone field as the user types it: digits grouped the way
 * {@link formatPhone} writes them, everything else dropped. It never throws and never checks the
 * operator, so it can run on every keystroke.
 *
 * @param text - What has been typed so far.
 * @returns The text to show in the field, `''` when nothing usable was typed.
 *
 * @example
 * ```ts
 * formatPhoneInput('0341234'); // '034 12 34'
 * formatPhoneInput('+261341'); // '+261 34 1'
 * ```
 */
export function formatPhoneInput(text: string): string {
  const digits = text.replace(NOT_A_DIGIT, '');
  if (text.trimStart().startsWith(INTERNATIONAL_MARK)) {
    if (!digits.startsWith(COUNTRY_CODE)) return `${INTERNATIONAL_MARK}${digits}`;
    const national = nationalGroups(digits.slice(COUNTRY_CODE.length));
    return `${INTERNATIONAL_MARK}${COUNTRY_CODE}${national === '' ? '' : ` ${national}`}`;
  }
  if (digits.startsWith(TRUNK_PREFIX)) {
    return `${TRUNK_PREFIX}${nationalGroups(digits.slice(TRUNK_PREFIX.length))}`;
  }
  return nationalGroups(digits);
}
