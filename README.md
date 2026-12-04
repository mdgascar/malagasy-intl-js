<p align="center"><img src="https://raw.githubusercontent.com/mdgascar/.github/main/profile/assets/mark.png" alt="md.gascar" width="72"></p>

# malagasy-intl-js

Small, dependency-free JavaScript helpers for Malagasy data, number words, phone numbers,
Ariary amounts and dates, built from **one shared spec** so every language behaves the same.

[![CI](https://github.com/mdgascar/malagasy-intl-js/actions/workflows/ci.yml/badge.svg)](https://github.com/mdgascar/malagasy-intl-js/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@mdgascar/malagasy-intl?label=%40mdgascar%2Fmalagasy-intl)](https://www.npmjs.com/package/@mdgascar/malagasy-intl)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/mdgascar/malagasy-intl-js/badge)](https://scorecard.dev/viewer/?uri=github.com/mdgascar/malagasy-intl-js)

Implements [spec](https://github.com/mdgascar/malagasy-intl-spec) **0.16.0** · [Docs & playground](https://mdgascar.github.io/malagasy-docs/) · PHP: [malagasy-intl-php](https://github.com/mdgascar/malagasy-intl-php)

## Modules

| Module                                                                                                 | What it does                                                           | Package                                           |
| ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- | ------------------------------------------------- |
| [number-words](https://github.com/mdgascar/malagasy-intl-spec/blob/dev/modules/number-words/README.md) | `21` → `iraika amby roapolo`                                           | [`@mdgascar/number-words`](packages/number-words) |
| [phone-number](https://github.com/mdgascar/malagasy-intl-spec/blob/dev/modules/phone-number/README.md) | Parse, validate and format `+261` mobile and fixed-line numbers        | [`@mdgascar/phone-number`](packages/phone-number) |
| [ariary](https://github.com/mdgascar/malagasy-intl-spec/blob/dev/modules/ariary/README.md)             | `1500` → `1 500 Ar`, parse, words, FMG                                 | [`@mdgascar/ariary`](packages/ariary)             |
| [date-time](https://github.com/mdgascar/malagasy-intl-spec/blob/dev/modules/date-time/README.md)       | `2026-11-23` → `Alatsinainy 23 Novambra 2026`, month and weekday names | [`@mdgascar/date-time`](packages/date-time)       |

`@mdgascar/malagasy-intl` bundles every JavaScript module. Each package keeps its own
`CHANGELOG.md`, written by Changesets on release.

```ts
import { formatPhone, spell } from '@mdgascar/malagasy-intl';

spell(2026); // 'enina amby roapolo sy roa arivo'
formatPhone('0341234567', 'international'); // '+261 34 12 345 67'
```

## How it works

```text
spec/modules/<module>/data.yaml  ──codegen──▶ packages/<module>/src/generated/
spec/modules/<module>/tests.yaml ──────────▶ conformance/ runs every vector
```

- **One source of truth.** Malagasy data lives once in [malagasy-intl-spec](https://github.com/mdgascar/malagasy-intl-spec), included
  here as a git submodule at `spec/`, each value with an official source and the date it was
  checked. Code never hard-codes it.
- **Tests are the contract.** A language port is done when it passes every vector.
- **Zero runtime dependencies.** ESM + CommonJS + types.

Why one repository per language: [ADR 0003](https://github.com/mdgascar/malagasy-intl-spec/blob/dev/docs/adr/0003-split-repos-per-language.md).

## Documentation

Guides, the API reference and a live playground (JavaScript and PHP) are at
**[mdgascar.github.io/malagasy-docs](https://mdgascar.github.io/malagasy-docs/)**.

## Repository layout

```text
packages/<module>/   one npm package each: src/ · test/ · etc/ (API report) · README · CHANGELOG
conformance/         runs every spec vector against the packages
spec/                malagasy-intl-spec, git submodule (read-only here)
tools/               codegen, new-module, spec-claim (dev only, never published)
docs/                coding handbook
```

## Contributing

Data and test vectors go to [malagasy-intl-spec](https://github.com/mdgascar/malagasy-intl-spec), no code needed. Code changes: start with
[CONTRIBUTING.md](.github/CONTRIBUTING.md) and issues labelled
[`good first issue`](https://github.com/mdgascar/malagasy-intl-js/labels/good%20first%20issue) or
[`no-code`](https://github.com/mdgascar/malagasy-intl-js/labels/no-code).

## License

[MIT](LICENSE)
