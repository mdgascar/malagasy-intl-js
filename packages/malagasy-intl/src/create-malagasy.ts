import { formatAriary, type AriaryFormatOptions } from '@mdgascar/ariary';
import {
  formatDate,
  spellDateTime,
  spellTime,
  type CalendarDate,
  type CalendarDateTime,
  type ClockTime,
  type DateStyle,
} from '@mdgascar/date-time';
import {
  MalagasyIntlError,
  describeError,
  spell,
  spellOrdinal,
  type ErrorCode,
  type MessageLocale,
  type NumberSystem,
} from '@mdgascar/number-words';
import { formatPhone, type PhoneNumber, type PhoneNumberFormat } from '@mdgascar/phone-number';

/**
 * What an app sets once: how numbers are spelled, how money, phone numbers and dates are written.
 *
 * @example
 * ```ts
 * const settings: MalagasySettings = { system: 'traditional', phoneFormat: 'international' };
 * ```
 */
export interface MalagasySettings {
  /** `standard` (default) or `traditional` words. */
  readonly system?: NumberSystem;
  /** Layout of money, as for `formatAriary`. */
  readonly ariary?: AriaryFormatOptions;
  /** `national` (default), `international` or `e164`. */
  readonly phoneFormat?: PhoneNumberFormat;
  /** Style of dates, as for `formatDate`; the library default when omitted. */
  readonly dateStyle?: DateStyle;
}

/**
 * Every writer of the library with the app's settings built in: one place to choose, then plain
 * calls everywhere.
 *
 * @example
 * ```ts
 * const mg = createMalagasy();
 * mg.words(21); // 'iraika amby roapolo'
 * ```
 */
export interface Malagasy {
  /** A number in words. */
  readonly words: (value: number | string | bigint) => string;
  /** A whole number as an ordinal. */
  readonly ordinal: (value: number | string | bigint) => string;
  /** An amount of money, in the configured layout. */
  readonly money: (amount: number | string | bigint) => string;
  /** A phone number, in the configured format. */
  readonly phone: (input: string | number | PhoneNumber) => string;
  /** A date, in the configured style. */
  readonly date: (input: string | number | CalendarDate | Date) => string;
  /** A time of day, in words. */
  readonly time: (input: string | number | ClockTime | Date) => string;
  /** A date and a time, in the configured style. */
  readonly dateTime: (input: string | number | CalendarDateTime | Date) => string;
  /** A message for the end user of a form. */
  readonly error: (
    error: ErrorCode | { readonly code: ErrorCode },
    locale?: MessageLocale,
  ) => string;
}

const SETTING_NAMES = ['system', 'ariary', 'phoneFormat', 'dateStyle'] as const;
const DEFAULT_PHONE_FORMAT: PhoneNumberFormat = 'national';
const DEFAULT_SYSTEM: NumberSystem = 'standard';

function assertKnownSettings(settings: object): void {
  const unknown = Object.keys(settings).filter(
    (name) => !(SETTING_NAMES as readonly string[]).includes(name),
  );
  if (unknown.length > 0) {
    throw new MalagasyIntlError(
      'INVALID_TYPE',
      `Unknown setting ${unknown.join(', ')}: the settings are ${SETTING_NAMES.join(', ')}.`,
    );
  }
}

/**
 * Builds the writers with the app's settings.
 *
 * @param settings - Optional `system`, `ariary`, `phoneFormat` and `dateStyle`.
 * @returns The writers: `words`, `ordinal`, `money`, `phone`, `date`, `time`, `dateTime`, `error`.
 * @throws MalagasyIntlError with `INVALID_TYPE` for a setting that does not exist.
 *
 * @example
 * ```ts
 * const mg = createMalagasy({ phoneFormat: 'international' });
 * mg.phone('0341234567'); // '+261 34 12 345 67'
 * mg.money(1500); // '1 500 Ar'
 * ```
 */
export function createMalagasy(settings: MalagasySettings = {}): Malagasy {
  assertKnownSettings(settings);
  const {
    system = DEFAULT_SYSTEM,
    ariary = {},
    phoneFormat = DEFAULT_PHONE_FORMAT,
    dateStyle,
  } = settings;
  return {
    words: (value) => spell(value, { system }),
    ordinal: (value) => spellOrdinal(value, { system }),
    money: (amount) => formatAriary(amount, ariary),
    phone: (input) => formatPhone(input, phoneFormat),
    date: (input) => formatDate(input, dateStyle),
    time: (input) => spellTime(input),
    dateTime: (input) => spellDateTime(input, dateStyle),
    error: (error, locale) => describeError(error, locale),
  };
}
