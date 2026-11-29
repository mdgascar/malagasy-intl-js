---
'@mdgascar/number-words': minor
'@mdgascar/phone-number': minor
'@mdgascar/ariary': minor
'@mdgascar/date-time': minor
'@mdgascar/malagasy-intl': minor
---

**Breaking: packages renamed** so each name says what it does (spec 0.12.0, no behaviour change).

| Before            | Now                       |
| ----------------- | ------------------------- |
| `@mdgascar/utils` | `@mdgascar/malagasy-intl` |
| `@mdgascar/words` | `@mdgascar/number-words`  |
| `@mdgascar/phone` | `@mdgascar/phone-number`  |
| `@mdgascar/date`  | `@mdgascar/date-time`     |
| `MdgError`        | `MalagasyIntlError`       |

`@mdgascar/ariary` keeps its name. Every function keeps its name and behaviour. Replace the
package names in your imports and `package.json`.
