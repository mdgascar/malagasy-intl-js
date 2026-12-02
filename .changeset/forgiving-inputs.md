---
'@mdgascar/number-words': minor
'@mdgascar/phone-number': minor
'@mdgascar/ariary': minor
'@mdgascar/date-time': minor
'@mdgascar/malagasy-intl': minor
---

Spec 0.16.0: no cleanup code needed before calling the library. Inputs that were `INVALID_FORMAT` or `INVALID_TYPE` now work:

| Call                                      | Before           | Now                                      |
| ----------------------------------------- | ---------------- | ---------------------------------------- |
| `spellTime('14:30:45')`                   | `INVALID_FORMAT` | the time to the minute (seconds dropped) |
| `spellTime('9h30')`, `spellTime('14h')`   | `INVALID_FORMAT` | `9:30`, `14:00` said in words            |
| `formatDate('2026-1-5')`                  | `INVALID_FORMAT` | `5 Janoary 2026`                         |
| `formatDate('2026-11-23 14:30:45')`       | `INVALID_FORMAT` | `23 Novambra 2026` (the time is ignored) |
| `spellDateTime('2026-11-23T14:30:45')`    | `INVALID_FORMAT` | seconds dropped                          |
| `parseDate('23-11-2026')`, `'23.11.2026'` | `INVALID_FORMAT` | `{ year: 2026, month: 11, day: 23 }`     |
| `parsePhone('+261 (0)34 12 345 67')`      | `INVALID_FORMAT` | the number                               |
| `parsePhone(341234567)`                   | `INVALID_TYPE`   | the number (its digits)                  |
| `spell(2026n)`, `formatAriary(1500n)`     | `INVALID_TYPE`   | the same as for the number (`bigint`)    |

Seconds are dropped, never rounded. A time zone (`Z`, `+03:00`) is still `INVALID_FORMAT`, with
a message that says to pass a `Date` or leave the zone out.
