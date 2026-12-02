# @mdgascar/date-time

Malagasy dates and times: write `23 Novambra 2026` and read it back, say the time
(`amin'ny roa ora sy telopolo minitra tolakandro`), month and weekday names.
Zero dependencies, ESM + CommonJS + types.

Implements spec 0.16.0.

```sh
npm install @mdgascar/date-time
```

```ts
import {
  formatDate,
  monthName,
  parseDate,
  parseTime,
  spellTime,
  weekdayName,
} from '@mdgascar/date-time';

formatDate('2026-11-23'); // '23 Novambra 2026'
formatDate('2026-11-23', 'full'); // 'Alatsinainy 23 Novambra 2026'
formatDate('2026-11-23', 'short'); // '2026-11-23' (CLDR)
formatDate('2026-11-23 14:30:45'); // '23 Novambra 2026' (a time after the date is ignored)
formatDate('2026-11-23T22:30:00Z'); // '24 Novambra 2026' (a time zone: read in Madagascar time, UTC+3)
spellTime('9h30'); // "amin'ny sivy ora sy telopolo minitra maraina" (also '14:30:45': seconds are dropped)
formatDate('2026-11-23', 'numeric'); // '23/11/2026'
formatDate({ year: 1960, month: 6, day: 26 }, 'full'); // 'Alahady 26 Jona 1960'

parseDate('23 Novambra 2026'); // { year: 2026, month: 11, day: 23 }
parseDate('23/11/2026'); // { year: 2026, month: 11, day: 23 }

spellTime('14:30'); // "amin'ny roa ora sy telopolo minitra tolakandro"
spellTime('07:15'); // "amin'ny fito ora sy dimy ambin'ny folo minitra maraina"
parseTime("amin'ny roa ora sy telopolo minitra tolakandro"); // { hour: 14, minute: 30 }
spellDateTime('2026-11-23T14:30'); // "23 Novambra 2026 amin'ny roa ora sy telopolo minitra tolakandro"

monthName(6); // 'Jona'
weekdayName(1); // 'Alatsinainy' (ISO 8601: Monday is 1)
```

Every writing function (`formatDate`, `monthName`, `weekdayName`, `spellTime`, `spellDateTime`) also has a safe form that never throws: `safeFormatDate` returns `{ success, data | error }` and `tryFormatDate` returns the value or `undefined`. Use them for values you do not control, such as database rows.

## Requirements

Node.js 22.18 or later (tested on 22, 24 and 26), Bun, Deno, or a browser with ES2022 (Chrome
and Edge 94+, Firefox 93+, Safari 16.4+). ESM and CommonJS. Full list:
[Supported versions](https://mdgascar.github.io/malagasy-intl-docs/docs/supported-versions/).

Rules, sources and recorded decisions: [spec/date](https://github.com/mdgascar/malagasy-intl-spec/blob/dev/modules/date-time/README.md).

Docs, API reference and a live playground: [mdgascar.github.io/malagasy-intl-docs/docs/date/](https://mdgascar.github.io/malagasy-intl-docs/docs/date/).
