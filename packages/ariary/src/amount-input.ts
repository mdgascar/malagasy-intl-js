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
const DIGIT = /\d/;
const ZERO = '0';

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
  const kept = Array.from(text)
    .filter((character) => DIGIT.test(character) || character === decimal)
    .join('');
  const at = kept.indexOf(decimal);
  const whole = at < 0 ? kept : kept.slice(0, at);
  const withoutZeros = whole.replace(LEADING_ZEROS, '');
  const digits = withoutZeros === '' && (whole !== '' || at >= 0) ? ZERO : withoutZeros;
  if (at < 0) return groupThousands(digits, grouping);
  return `${groupThousands(digits, grouping)}${decimal}${kept.slice(at + decimal.length).replaceAll(decimal, '')}`;
}
