---
'@mdgascar/ariary': minor
'@mdgascar/malagasy-intl': minor
---

New `grouping: 'none'` (spec 0.14.0): no thousand separator. `formatAriary(1500.5, { grouping: 'none' })` writes `Ar 1500,5`; `parseAriary` then accepts only digits and one decimal mark, so `parseAriary('1.5', { grouping: 'none', decimal: 'dot' })` is `1.5` and `1 500` is `INVALID_FORMAT`. The defaults do not change.
