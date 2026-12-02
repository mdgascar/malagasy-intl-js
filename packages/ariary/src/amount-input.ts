/**
 * Typing in an amount field (rule 7): the text typed so far, grouped as `formatAriary` groups it.
 */
import { assertKnownOptions } from './known-options.ts';
import { groupThousands } from './format.ts';
import {
  assertOptionsObject,
  formatGroupingId,
  resolveDecimalSeparator,
  resolveGrouping,
  type AriarySeparatorOptions,
} from './separator-options.ts';

const INPUT_OPTION_NAMES = ['grouping', 'decimal'] as const;
const LEADING_ZEROS = /^0+/;
const NOT_A_DIGIT = /\D/g;
const ZERO = '0';

function onlyDigits(text: string): string {
  return text.replace(NOT_A_DIGIT, '');
}

/** The digits without leading zeros, `0` when only zeros were typed. */
function significantDigits(digits: string): string {
  return digits.replace(LEADING_ZEROS, '') || ZERO;
}

function groupWholeDigits(digits: string, grouping: string): string {
  return digits === '' ? '' : groupThousands(significantDigits(digits), grouping);
}

/**
 * Formats the text of an amount field as the user types it: digits grouped by thousands, the
 * decimal separator kept, everything else dropped. It never throws a format error, so it can run
 * on every keystroke.
 *
 * @param text - What has been typed so far.
 * @param options - Optional `grouping` and `decimal`, as for {@link formatAriary}.
 * @returns The text to show in the field, `''` when nothing usable was typed.
 * @throws {@link MalagasyIntlError} `INVALID_TYPE` for options that do not exist or are not allowed.
 *
 * @example
 * ```ts
 * formatAmountInput('1500'); // '1 500'
 * formatAmountInput('1500,'); // '1 500,'
 * formatAmountInput('Ar 1500,5'); // '1 500,5'
 * ```
 */
export function formatAmountInput(text: string, options: AriarySeparatorOptions = {}): string {
  assertOptionsObject(options);
  assertKnownOptions(options, INPUT_OPTION_NAMES);
  const decimal = resolveDecimalSeparator(options);
  const grouping = resolveGrouping(formatGroupingId(options), decimal);
  const decimalIndex = text.indexOf(decimal);
  if (decimalIndex < 0) return groupWholeDigits(onlyDigits(text), grouping);
  const whole = groupThousands(
    significantDigits(onlyDigits(text.slice(0, decimalIndex))),
    grouping,
  );
  return `${whole}${decimal}${onlyDigits(text.slice(decimalIndex + decimal.length))}`;
}
