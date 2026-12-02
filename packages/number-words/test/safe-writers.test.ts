import { describeSafeWriters } from '../../../conformance/safe-writer-cases.ts';
import { safeSpell, safeSpellOrdinal, trySpell, trySpellOrdinal } from '../src/index.ts';

const TWENTY_ONE = 21;
const TWENTY_ONE_IN_WORDS = 'iraika amby roapolo';
const NEGATIVE = -1;
const THIRD = 3;
const THIRD_IN_WORDS = 'fahatelo';
const ZERO = 0;

describeSafeWriters([
  {
    name: 'spell',
    safe: safeSpell,
    attempt: trySpell,
    goodArgs: [TWENTY_ONE],
    expected: TWENTY_ONE_IN_WORDS,
    badArgs: [NEGATIVE],
  },
  {
    name: 'spellOrdinal',
    safe: safeSpellOrdinal,
    attempt: trySpellOrdinal,
    goodArgs: [THIRD],
    expected: THIRD_IN_WORDS,
    badArgs: [ZERO],
  },
]);
