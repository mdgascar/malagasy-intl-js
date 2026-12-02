# @mdgascar/phone-number

Parse, validate and format Madagascar (+261) phone numbers, mobile and fixed. Zero dependencies,
ESM + CommonJS + types.

Implements spec 0.16.0.

```sh
npm install @mdgascar/phone-number
```

```ts
import {
  OPERATOR_NAMES,
  formatPhone,
  isValidPhone,
  parsePhone,
  safeParsePhone,
  tryParsePhone,
} from '@mdgascar/phone-number';

parsePhone('034 12 345 67');
// { e164: '+261341234567', nationalNumber: '341234567', operator: 'yas', type: 'mobile', area: null }
parsePhone('+261 (0)34 12 345 67'); // the same number: a (0) after +261 is ignored
parsePhone(341234567); // the same number: a whole number is read as its digits
parsePhone('020 22 421 19').area; // { name: 'Antananarivo', province: 'Antananarivo' }

formatPhone('+261341234567', 'national'); // '034 12 345 67'
isValidPhone('031 12 345 67'); // false
tryParsePhone('031 12 345 67'); // undefined (never throws)

const result = safeParsePhone(userInput);
if (!result.success) console.log(result.error.code); // 'INVALID_FORMAT' | 'UNKNOWN_OPERATOR' | …

OPERATOR_NAMES.yas; // 'Yas Madagascar'
```

Every writing function (`formatPhone`) also has a safe form that never throws: `safeFormatPhone` returns `{ success, data | error }` and `tryFormatPhone` returns the value or `undefined`. Use them for values you do not control, such as database rows.

## Requirements

Node.js 22.18 or later (tested on 22, 24 and 26), Bun, Deno, or a browser with ES2022 (Chrome
and Edge 94+, Firefox 93+, Safari 16.4+). ESM and CommonJS. Full list:
[Supported versions](https://mdgascar.github.io/malagasy-intl-docs/docs/supported-versions/).

Rules, operator prefixes and sources: [spec/phone](https://github.com/mdgascar/malagasy-intl-spec/blob/dev/modules/phone-number/README.md).

Docs, API reference and a live playground: [mdgascar.github.io/malagasy-intl-docs/docs/phone/](https://mdgascar.github.io/malagasy-intl-docs/docs/phone/).
