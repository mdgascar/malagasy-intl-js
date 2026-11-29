---
'@mdgascar/words': minor
'@mdgascar/phone': minor
'@mdgascar/ariary': minor
'@mdgascar/date': minor
'@mdgascar/utils': minor
---

Spec 0.11.0: the `AMBIGUOUS` error code is gone.

- **words**: `parseWords` reads up to 15 digits before and after `faingo` (below one million
  billion, where every phrase names one number). Larger values throw `OUT_OF_RANGE`.
- **date**: without a style, `parseDate` tries the styles in order and the first that reads wins:
  `parseDate('5 Mey 12')` is 5 May of year 12.
