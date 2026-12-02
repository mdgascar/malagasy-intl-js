import { describeSafeWriters } from '../../../conformance/safe-writer-cases.ts';
import {
  safeAriaryToFmg,
  safeFmgToAriary,
  safeFormatAriary,
  safeFormatFmg,
  safeSpellAriary,
  tryAriaryToFmg,
  tryFmgToAriary,
  tryFormatAriary,
  tryFormatFmg,
  trySpellAriary,
} from '../src/index.ts';

const ARIARY = 1500;
const FRANCS = 7500;
const NEGATIVE = -1;
const NEGATIVE_FRANCS = -5;
const NOT_AN_AMOUNT = 'abc';
const ARIARY_TEXT = '1\u00a0500\u00a0Ar';
const FRANC_TEXT = '7 500 Fmg';
const ARIARY_IN_WORDS = 'dimanjato sy arivo ariary';

describeSafeWriters([
  {
    name: 'formatAriary',
    safe: safeFormatAriary,
    attempt: tryFormatAriary,
    goodArgs: [ARIARY],
    expected: ARIARY_TEXT,
    badArgs: [NOT_AN_AMOUNT],
  },
  {
    name: 'formatFmg',
    safe: safeFormatFmg,
    attempt: tryFormatFmg,
    goodArgs: [FRANCS],
    expected: FRANC_TEXT,
    badArgs: [NOT_AN_AMOUNT],
  },
  {
    name: 'spellAriary',
    safe: safeSpellAriary,
    attempt: trySpellAriary,
    goodArgs: [ARIARY],
    expected: ARIARY_IN_WORDS,
    badArgs: [NEGATIVE],
  },
  {
    name: 'fmgToAriary',
    safe: safeFmgToAriary,
    attempt: tryFmgToAriary,
    goodArgs: [FRANCS],
    expected: ARIARY,
    badArgs: [NEGATIVE_FRANCS],
  },
  {
    name: 'ariaryToFmg',
    safe: safeAriaryToFmg,
    attempt: tryAriaryToFmg,
    goodArgs: [ARIARY],
    expected: FRANCS,
    badArgs: [NEGATIVE],
  },
]);
