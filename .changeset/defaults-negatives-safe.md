---
'@mdgascar/number-words': minor
'@mdgascar/phone-number': minor
'@mdgascar/ariary': minor
'@mdgascar/date-time': minor
'@mdgascar/malagasy-intl': minor
---

Spec 0.15.0.

**Breaking:** `formatAriary` and `formatFmg` write the symbol after the amount by default.

| Call                                               | Before           | Now         |
| -------------------------------------------------- | ---------------- | ----------- |
| `formatAriary(1500)`                               | `Ar 1 500`       | `1 500 Ar`  |
| `formatAriary(1500, { currencyDisplay: 'code' })`  | `MGA 1 500`      | `1 500 MGA` |
| `formatAriary(1500, { symbolPosition: 'before' })` | `Ar 1 500`       | `Ar 1 500`  |
| `formatAriary(-1500)`                              | `OUT_OF_RANGE`   | `-1 500 Ar` |
| `parseAriary('-1 500 Ar')`                         | `INVALID_FORMAT` | `-1500`     |

Negative amounts are written and read with the minus sign right before the digits. Amounts in
words and FMG conversions stay from 0.

New safe forms of every writing function, named like the parsers: `safeSpell` / `trySpell`,
`safeFormatAriary` / `tryFormatAriary`, `safeFormatPhone` / `tryFormatPhone`,
`safeFormatDate` / `tryFormatDate`, `safeSpellTime` / `trySpellTime` and the others. `safe…`
returns `{ success, data | error }`, `try…` returns the value or `undefined`; neither throws.
