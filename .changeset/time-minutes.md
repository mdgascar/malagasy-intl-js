---
'@mdgascar/date-time': minor
'@mdgascar/malagasy-intl': minor
---

**Breaking (spec 0.13.0):** `spellTime` and `spellDateTime` count every minute with `minitra`,
and the parts of the day change at night. `parseTime` reads only this spelling.

| Time  | Before                                  | Now                                                    |
| ----- | --------------------------------------- | ------------------------------------------------------ |
| 14:30 | `amin'ny roa sy sasany tolakandro`      | `amin'ny roa sy telopolo minitra tolakandro`           |
| 07:15 | `amin'ny fito sy fahefany maraina`      | `amin'ny fito sy dimy ambin'ny folo minitra maraina`   |
| 17:45 | `amin'ny enina latsaka fahefany hariva` | `amin'ny dimy sy dimy amby efapolo minitra tolakandro` |
| 02:00 | `amin'ny roa maraina`                   | `amin'ny roa alina`                                    |
| 20:00 | `amin'ny valo hariva`                   | `amin'ny valo alina`                                   |

Parts of the day: `alina` 0–3 and 20–23, `maraina` 4–11, `atoandro` 12, `tolakandro` 13–17,
`hariva` 18–19.
