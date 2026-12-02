# @mdgascar/malagasy-intl

Every malagasy-intl module in one install: Malagasy number words, phone numbers, Ariary amounts
and dates.

Implements spec 0.16.0.

```sh
npm install @mdgascar/malagasy-intl
```

```ts
import { formatAriary, formatDate, formatPhone, spell, spellTime } from '@mdgascar/malagasy-intl';

spell(21); // 'iraika amby roapolo'
formatPhone('0341234567', 'international'); // '+261 34 12 345 67'
formatAriary(1500); // '1 500 Ar'
formatDate('2026-11-23', 'full'); // 'Alatsinainy 23 Novambra 2026'
spellTime('14:30'); // "amin'ny roa ora sy telopolo minitra tolakandro"
```

Set your choices once and call plain writers everywhere:

```ts
import { createMalagasy } from '@mdgascar/malagasy-intl';

const mg = createMalagasy({ phoneFormat: 'international' });
mg.words(21); // 'iraika amby roapolo'
mg.money(1500); // '1 500 Ar'
mg.phone('0341234567'); // '+261 34 12 345 67'
mg.error('INVALID_FORMAT', 'fr'); // a message for the end user, in French
```

Settings: `system` (`standard` or `traditional`), `ariary` (the `formatAriary` options),
`phoneFormat` and `dateStyle`. A setting that does not exist is `INVALID_TYPE`.

Prefer the single-module packages (`@mdgascar/number-words`, `phone-number`, `ariary`, `date-time`) when
you need only one.

## Requirements

Node.js 22.18 or later (tested on 22, 24 and 26), Bun, Deno, or a browser with ES2022 (Chrome
and Edge 94+, Firefox 93+, Safari 16.4+). ESM and CommonJS. Full list:
[Supported versions](https://mdgascar.github.io/malagasy-intl-docs/docs/supported-versions/).

Docs, API reference and a live playground: [mdgascar.github.io/malagasy-intl-docs/docs/installation/using-utils-bundle/](https://mdgascar.github.io/malagasy-intl-docs/docs/installation/using-utils-bundle/).
