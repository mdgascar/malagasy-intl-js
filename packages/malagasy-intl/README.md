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

Prefer the single-module packages (`@mdgascar/number-words`, `phone`, `ariary`, `date`) when
you need only one.

## Requirements

Node.js 22.18 or later (tested on 22, 24 and 26), Bun, Deno, or a browser with ES2022 (Chrome
and Edge 94+, Firefox 93+, Safari 16.4+). ESM and CommonJS. Full list:
[Supported versions](https://mdgascar.github.io/malagasy-intl-docs/docs/supported-versions/).

Docs, API reference and a live playground: [mdgascar.github.io/malagasy-intl-docs/docs/installation/using-utils-bundle/](https://mdgascar.github.io/malagasy-intl-docs/docs/installation/using-utils-bundle/).
