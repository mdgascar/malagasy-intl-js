# @mdgascar/ariary

Malagasy Ariary amounts: format the Malagasy way (`1 500,5 Ar`: space or dot for thousands,
comma for decimals; other conventions opt-in), read amounts
typed by users, write them in words, and convert old francs (FMG). Zero third-party
dependencies, ESM + CommonJS + types.

Implements spec 0.16.0.

```sh
npm install @mdgascar/ariary
```

```ts
import {
  ariaryToFmg,
  spellAriary,
  fmgToAriary,
  formatAriary,
  formatFmg,
  parseAriary,
  safeParseAriary,
  tryParseAriary,
} from '@mdgascar/ariary';

formatAriary(1500); // '1 500 Ar' (no-break spaces)
formatAriary(1500.5); // '1 500,5 Ar' (decimal comma)
formatAriary(1500, { grouping: 'dot' }); // '1.500 Ar'
formatAriary(1500, { symbolPosition: 'before' }); // 'Ar 1 500'
formatAriary(-1500); // '-1 500 Ar' (minus sign before the digits)
formatAriary(1500, { currencyDisplay: 'code' }); // '1 500 MGA'
formatAriary(1500.5, { grouping: 'comma', decimal: 'dot' }); // '1,500.5 Ar' (opt-in)
formatAriary(1500.5, { grouping: 'none' }); // '1500,5 Ar' (no thousand separator)

parseAriary('1.500 Ar'); // 1500
parseAriary('1 500,50 Ar'); // 1500.5
parseAriary('1.5', { grouping: 'none', decimal: 'dot' }); // 1.5 (strict: digits and one decimal mark)
parseAriary('1,500'); // 1.5: by default the comma is the decimal separator
parseAriary('1,500', { grouping: 'comma', decimal: 'dot' }); // 1500, for English-style text
tryParseAriary('1.5'); // undefined (never throws): a dot is not a decimal point by default
safeParseAriary('1.5'); // { success: false, error: MalagasyIntlError INVALID_FORMAT }

spellAriary(1500); // 'dimanjato sy arivo ariary'
spellAriary(1500.5); // 'dimanjato sy arivo faingo dimy ariary'
fmgToAriary(7500); // 1500
fmgToAriary(7501); // 1500.2
ariaryToFmg(0.07); // 0.35 (exact, never 0.35000000000000003)
formatFmg(7500); // '7 500 Fmg'
```

Every writing function also has a safe form that never throws: `safeFormatAriary` returns
`{ success, data | error }` and `tryFormatAriary` returns the value or `undefined` (the same
for `formatFmg`, `spellAriary`, `fmgToAriary` and `ariaryToFmg`). Use them for values you do
not control, such as database rows.

```ts
tryFormatAriary(1500); // '1 500 Ar'
tryFormatAriary('abc'); // undefined
```

Nothing is ever rounded: an amount a number cannot hold exactly throws `PRECISION_LOSS`, and
`{ as: 'text' }` gives the exact digits (`parseAriary('1 500,50', { as: 'text' })` → `'1500.5'`).

## Requirements

Node.js 22.18 or later (tested on 22, 24 and 26), Bun, Deno, or a browser with ES2022 (Chrome
and Edge 94+, Firefox 93+, Safari 16.4+). ESM and CommonJS. Full list:
[Supported versions](https://mdgascar.github.io/malagasy-intl-docs/docs/supported-versions/).

Rules, sources and recorded decisions: [spec/ariary](https://github.com/mdgascar/malagasy-intl-spec/blob/dev/modules/ariary/README.md).

Docs, API reference and a live playground: [mdgascar.github.io/malagasy-intl-docs/docs/ariary/](https://mdgascar.github.io/malagasy-intl-docs/docs/ariary/).
