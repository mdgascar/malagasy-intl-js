# @mdgascar/date

## 0.17.0

### Minor Changes

- [#85](https://github.com/mdgascar/malagasy-intl-js/pull/85) [`b4a15c0`](https://github.com/mdgascar/malagasy-intl-js/commit/b4a15c049d97f6212e562bd714b7be8c36161796) Thanks [@johan-mickael](https://github.com/johan-mickael)! - Spec 0.16.0: no cleanup code needed before calling the library. Inputs that were `INVALID_FORMAT` or `INVALID_TYPE` now work:
  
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

### Patch Changes

- Updated dependencies [[`b4a15c0`](https://github.com/mdgascar/malagasy-intl-js/commit/b4a15c049d97f6212e562bd714b7be8c36161796)]:
  - @mdgascar/number-words@0.17.0

## 0.16.0

### Minor Changes

- [#81](https://github.com/mdgascar/malagasy-intl-js/pull/81) [`3fbc951`](https://github.com/mdgascar/malagasy-intl-js/commit/3fbc9517d0ce0f269ff48f4b3017f16ddb603684) Thanks [@johan-mickael](https://github.com/johan-mickael)! - Spec 0.15.0.
  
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

### Patch Changes

- Updated dependencies [[`3fbc951`](https://github.com/mdgascar/malagasy-intl-js/commit/3fbc9517d0ce0f269ff48f4b3017f16ddb603684)]:
  - @mdgascar/number-words@0.16.0

## 0.15.0

### Patch Changes

- Updated dependencies []:
  - @mdgascar/number-words@0.15.0

## 0.14.0

### Minor Changes

- [#73](https://github.com/mdgascar/malagasy-intl-js/pull/73) [`954556a`](https://github.com/mdgascar/malagasy-intl-js/commit/954556ae86f151086902c9a338a9120dd501477e) Thanks [@johan-mickael](https://github.com/johan-mickael)! - **Breaking (spec 0.13.0):** `spellTime` and `spellDateTime` count every minute with `minitra`,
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

### Patch Changes

- Updated dependencies []:
  - @mdgascar/number-words@0.14.0

## 0.13.1

### Patch Changes

- [#70](https://github.com/mdgascar/malagasy-intl-js/pull/70) [`d5b42a2`](https://github.com/mdgascar/malagasy-intl-js/commit/d5b42a2a1f91c1253894de90214f132089d9c484) Thanks [@johan-mickael](https://github.com/johan-mickael)! - First release of the renamed packages from CI, with npm provenance. 0.13.0 of
  `number-words`, `phone-number`, `date-time` and `malagasy-intl` was published by hand without
  provenance; 0.13.1 is the same code, built and signed by GitHub Actions. No behaviour change.
- Updated dependencies [[`d5b42a2`](https://github.com/mdgascar/malagasy-intl-js/commit/d5b42a2a1f91c1253894de90214f132089d9c484)]:
  - @mdgascar/number-words@0.13.1

## 0.13.0

### Minor Changes

- [#66](https://github.com/mdgascar/malagasy-intl-js/pull/66) [`2e87a52`](https://github.com/mdgascar/malagasy-intl-js/commit/2e87a525823bcc7689ea1aa0a1d629d9890daeb3) Thanks [@johan-mickael](https://github.com/johan-mickael)! - **Breaking: packages renamed** so each name says what it does (spec 0.12.0, no behaviour change).
  
  | Before            | Now                       |
  | ----------------- | ------------------------- |
  | `@mdgascar/utils` | `@mdgascar/malagasy-intl` |
  | `@mdgascar/words` | `@mdgascar/number-words`  |
  | `@mdgascar/phone` | `@mdgascar/phone-number`  |
  | `@mdgascar/date`  | `@mdgascar/date-time`     |
  | `MdgError`        | `MalagasyIntlError`       |
  
  `@mdgascar/ariary` keeps its name. Every function keeps its name and behaviour. Replace the
  package names in your imports and `package.json`.

### Patch Changes

- Updated dependencies [[`2e87a52`](https://github.com/mdgascar/malagasy-intl-js/commit/2e87a525823bcc7689ea1aa0a1d629d9890daeb3)]:
  - @mdgascar/number-words@0.13.0

## 0.12.0

### Minor Changes

- [#62](https://github.com/mdgascar/mdg-utils-js/pull/62) [`d3717b0`](https://github.com/mdgascar/mdg-utils-js/commit/d3717b087e3134e477f10c2a4d5162ca32c5d44d) Thanks [@johan-mickael](https://github.com/johan-mickael)! - `spellDateTime` writes a date and a time: the date in a style, then the time in words.
  `spellDateTime('2026-11-23T14:30')` → `23 Novambra 2026 amin'ny roa sy sasany tolakandro`.

- [#62](https://github.com/mdgascar/mdg-utils-js/pull/62) [`d3717b0`](https://github.com/mdgascar/mdg-utils-js/commit/d3717b087e3134e477f10c2a4d5162ca32c5d44d) Thanks [@johan-mickael](https://github.com/johan-mickael)! - Spec 0.11.0: the `AMBIGUOUS` error code is gone.
  
  - **words**: `parseWords` reads up to 15 digits before and after `faingo` (below one million
    billion, where every phrase names one number). Larger values throw `OUT_OF_RANGE`.
  - **date**: without a style, `parseDate` tries the styles in order and the first that reads wins:
    `parseDate('5 Mey 12')` is 5 May of year 12.

### Patch Changes

- Updated dependencies [[`d3717b0`](https://github.com/mdgascar/mdg-utils-js/commit/d3717b087e3134e477f10c2a4d5162ca32c5d44d)]:
  - @mdgascar/words@0.12.0

## 0.11.0

### Minor Changes

- [#56](https://github.com/mdgascar/mdg-utils-js/pull/56) [`5d51fdf`](https://github.com/mdgascar/mdg-utils-js/commit/5d51fdf5c87836fa4def16030137f98d12833206) Thanks [@johan-mickael](https://github.com/johan-mickael)! - Spec 0.10.0.
  
  - **date**: `spellTime` says the time of day in Malagasy: `spellTime('14:30')` →
    `amin'ny roa sy sasany tolakandro`, `spellTime('17:45')` → `amin'ny enina latsaka fahefany hariva`.
    `parseTime` / `safeParseTime` / `tryParseTime` read it back.
  - **ariary**: `currencyDisplay: 'code'` writes the ISO code: `formatAriary(1500, { currencyDisplay: 'code' })`
    → `MGA 1 500` (`MGF` for old francs).

### Patch Changes

- Updated dependencies [[`5d51fdf`](https://github.com/mdgascar/mdg-utils-js/commit/5d51fdf5c87836fa4def16030137f98d12833206)]:
  - @mdgascar/words@0.11.0

## 0.10.0

### Minor Changes

- [#52](https://github.com/mdgascar/mdg-utils-js/pull/52) [`a66cdbc`](https://github.com/mdgascar/mdg-utils-js/commit/a66cdbc7c5db4b5e2df6e5183d0de16d45590bc4) Thanks [@johan-mickael](https://github.com/johan-mickael)! - Spec 0.9.0.
  
  - **words**: counts before a group word are one phrase joined by `amby`, so every number below
    one million billion has its own words: 201 000 000 is now `iraika amby roanjato tapitrisa`
    (it shared `iray sy roanjato tapitrisa` with 200 000 001), 280 000 000 is
    `valopolo amby roanjato tapitrisa` (dictionary, Wikipedia). New `spellOrdinal` (`fahatelo`)
    and `parseWords` / `safeParseWords` / `tryParseWords`, which read the words back.
  - **ariary**: nothing is rounded anymore. Reading or converting an amount a number cannot hold
    throws `PRECISION_LOSS`; `{ as: 'text' }` gives the exact digits. Every function that takes
    an amount also takes decimal text. Reading takes up to 329 characters, so every formatted
    amount reads back.
  - **phone**: `036` (Yas) and fixed lines (`020`, `022`) are valid. A parsed number has `type`
    (`mobile` or `fixed`) and `area` (the town of a geographic number, or `null`).
  - **date**: new `parseDate` / `safeParseDate` / `tryParseDate` read every style back.
  
  Breaking:
  
  | Before                                                         | Now                              |
  | -------------------------------------------------------------- | -------------------------------- |
  | `spell(201_000_000)` → `iray sy roanjato tapitrisa`            | `iraika amby roanjato tapitrisa` |
  | `parseAriary` above `Number.MAX_SAFE_INTEGER` → `OUT_OF_RANGE` | `PRECISION_LOSS`                 |
  | `ariaryToFmg` result too large → `OUT_OF_RANGE`                | `PRECISION_LOSS`                 |
  | `parsePhone('020 22 421 19')` → `UNKNOWN_OPERATOR`             | a fixed-line number              |
  | `formatAriary('1500')` → `INVALID_TYPE`                        | `Ar 1 500`                       |

## 0.9.0

### Minor Changes

- [#49](https://github.com/mdgascar/mdg-utils-js/pull/49) [`2d31dfa`](https://github.com/mdgascar/mdg-utils-js/commit/2d31dfa3a927d1bc0ce62e3de6fd8491586b9959) Thanks [@johan-mickael](https://github.com/johan-mickael)! - **Breaking:** the public API now uses the domain's words (spec 0.8.0). Rename your calls:
  
  | Was                                                               | Now                                             |
  | ----------------------------------------------------------------- | ----------------------------------------------- |
  | `numberToWords`                                                   | `spell`                                         |
  | `ariaryToWords`                                                   | `spellAriary`                                   |
  | `parsePhoneNumber`, `safeParsePhoneNumber`, `tryParsePhoneNumber` | `parsePhone`, `safeParsePhone`, `tryParsePhone` |
  | `isValidPhoneNumber`, `formatPhoneNumber`                         | `isValidPhone`, `formatPhone`                   |
  | `getMonthName`, `getWeekdayName`                                  | `monthName`, `weekdayName`                      |
  
  The options type `NumberToWordsOptions` is now `SpellOptions`. Behaviour is unchanged; the other types keep their names (`PhoneNumber`, `NumberSystem`, …).

- [#47](https://github.com/mdgascar/mdg-utils-js/pull/47) [`4c29b12`](https://github.com/mdgascar/mdg-utils-js/commit/4c29b12f81806119c5edf9c8c07ff214d7448e47) Thanks [@johan-mickael](https://github.com/johan-mickael)! - Implement spec 0.8.0: `spell` and `spellAriary` also take plain decimal text, read
  exactly with no floating-point rounding: `spell('2000000000000000.9')` →
  `roa tapitrisa lavitrisa faingo sivy`. Text that is not plain decimal throws `INVALID_FORMAT`.
  In the traditional system, a number of 10¹⁹ or more (text only) is written in the standard
  system.

## 0.8.0

### Minor Changes

- [#43](https://github.com/mdgascar/mdg-utils-js/pull/43) [`29d0754`](https://github.com/mdgascar/mdg-utils-js/commit/29d0754175927bab231542b57751dcd7d862dc08) Thanks [@johan-mickael](https://github.com/johan-mickael)! - Implement spec 0.7.0: `numberToWords(value, { system: 'traditional' })` and
  `ariaryToWords(amount, { system: 'traditional' })` name every power of ten
  (`30 000 000` → `telo safatsiroa`). The standard system stays the default and its output is
  unchanged. New types `NumberSystem` and `NumberToWordsOptions`.

## 0.7.0

No changes in this release.

## 0.6.0

No changes in this release.

## 0.5.0

No changes in this release.

## 0.4.0

No changes in this release.

## 0.3.0

No changes in this release.

## 0.2.1

### Patch Changes

- [#12](https://github.com/mdgascar/mdg-utils-js/pull/12) [`c055792`](https://github.com/mdgascar/mdg-utils-js/commit/c05579266373f29e2b97755eda7715503fd86a43) Thanks [@johan-mickael](https://github.com/johan-mickael)! - Implement spec 0.2.0 (new file layout, no data change): `SPEC_VERSION` is now `0.2.0`. Package metadata points at the flattened `packages/` folder.

## 0.2.0

### Minor Changes

- [#8](https://github.com/mdgascar/mdg-utils/pull/8) [`92a9a1e`](https://github.com/mdgascar/mdg-utils/commit/92a9a1eac60cf755fdd6a8097ffb3cf2fe219d2a) Thanks [@johan-mickael](https://github.com/johan-mickael)! - New package: write dates in Malagasy (`Alatsinainy 23 Novambra 2026`) with CLDR styles plus a `numeric` style (`23/11/2026`), and get month and weekday names.
