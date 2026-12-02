---
'@mdgascar/number-words': minor
'@mdgascar/phone-number': minor
'@mdgascar/ariary': minor
'@mdgascar/date-time': minor
'@mdgascar/malagasy-intl': minor
---

Spec 0.16.0: no cleanup code needed before calling the library. Inputs that were `INVALID_FORMAT` or `INVALID_TYPE` now work:

| Call                                                        | Before           | Now                                                                        |
| ----------------------------------------------------------- | ---------------- | -------------------------------------------------------------------------- |
| `spellTime('14:30:45')`                                     | `INVALID_FORMAT` | the time to the minute (seconds dropped)                                   |
| `spellTime('9h30')`, `spellTime('14h')`                     | `INVALID_FORMAT` | `9:30`, `14:00` said in words                                              |
| `formatDate('2026-1-5')`                                    | `INVALID_FORMAT` | `5 Janoary 2026`                                                           |
| `formatDate('2026-11-23 14:30:45')`                         | `INVALID_FORMAT` | `23 Novambra 2026` (the time is ignored)                                   |
| `spellDateTime('2026-11-23T14:30:45')`                      | `INVALID_FORMAT` | seconds dropped                                                            |
| `parseDate('23-11-2026')`, `'23.11.2026'`                   | `INVALID_FORMAT` | `{ year: 2026, month: 11, day: 23 }`                                       |
| `spellTime('14:30Z')`, `formatDate('2026-11-23T22:30:00Z')` | `INVALID_FORMAT` | read as an instant in Madagascar time (UTC+3): `17:30`, `24 Novambra 2026` |
| `parsePhone('+261 (0)34 12 345 67')`                        | `INVALID_FORMAT` | the number                                                                 |
| `parsePhone(341234567)`                                     | `INVALID_TYPE`   | the number (its digits)                                                    |
| `spell(2026n)`, `formatAriary(1500n)`                       | `INVALID_TYPE`   | the same as for the number (`bigint`)                                      |

**Breaking:** `spellTime` and `spellDateTime` say `ora` (hour) after the hour, so `parseTime` reads only the new spelling.

| Time  | Before                                       | Now                                              |
| ----- | -------------------------------------------- | ------------------------------------------------ |
| 14:30 | `amin'ny roa sy telopolo minitra tolakandro` | `amin'ny roa ora sy telopolo minitra tolakandro` |
| 14:00 | `amin'ny roa tolakandro`                     | `amin'ny roa ora tolakandro`                     |

Seconds are dropped, never rounded. A text with a time zone (`Z`, `+03:00`, `-05:00`) is an
instant, read in Madagascar time: UTC+3 all year, with no daylight saving, so the day can
change (`2026-11-23T22:30:00Z` is 24 November, 01:30).

Also new in spec 0.16.0:

| Call                                                                      | Before                 | Now                                                         |
| ------------------------------------------------------------------------- | ---------------------- | ----------------------------------------------------------- |
| `spell(2026, { systm: 'standard' })`, `formatAriary(1500, { typo })`      | the option was ignored | `INVALID_TYPE` naming the unknown option                    |
| `formatPhone(parsePhone(text), 'national')`                               | `INVALID_TYPE`         | the number                                                  |
| `formatDate(Date.now())`, `spellTime(Date.now())`                         | `INVALID_TYPE`         | read as Unix milliseconds in Madagascar time (2001 to 2200) |
| `spell(' 2026 ')`, `formatAriary(' 1500 ')`, `formatDate(' 2026-11-23 ')` | `INVALID_FORMAT`       | spaces around the text are ignored                          |

New functions: `parseOrdinal`, `parseDateTime` (each with `safe` and `try` forms), `formatPhoneInput` and `formatAmountInput` for fields being typed, and `describeError(error, 'en' | 'fr')` for a message to show the end user.

`createMalagasy(settings)` in `@mdgascar/malagasy-intl` gives every writer with your settings built in: `words`, `ordinal`, `money`, `phone`, `date`, `time`, `dateTime`, `phoneInput`, `amountInput` and `error`. Settings are `system`, `ariary`, `phoneFormat` and `dateStyle`; an unknown setting is `INVALID_TYPE`. `formatDate`, `spellTime` and `spellDateTime` now list `number` (Unix milliseconds) in their types.
