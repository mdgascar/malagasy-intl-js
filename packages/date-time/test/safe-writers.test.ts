import { describeSafeWriters } from '../../../conformance/safe-writer-cases.ts';
import {
  safeFormatDate,
  safeMonthName,
  safeSpellDateTime,
  safeSpellTime,
  safeWeekdayName,
  tryFormatDate,
  tryMonthName,
  trySpellDateTime,
  trySpellTime,
  tryWeekdayName,
} from '../src/index.ts';

const DATE_TEXT = '2026-11-23';
const DATE_IN_WORDS = '23 Novambra 2026';
const IMPOSSIBLE_DATE_TEXT = '2026-02-30';
const NOVEMBER = 11;
const NOVEMBER_NAME = 'Novambra';
const NO_SUCH_MONTH = 13;
const MONDAY = 1;
const MONDAY_NAME = 'Alatsinainy';
const NO_SUCH_WEEKDAY = 8;
const TIME_TEXT = '14:30';
const TIME_IN_WORDS = "amin'ny roa ora sy telopolo minitra tolakandro";
const NO_SUCH_TIME_TEXT = '25:00';
const DATE_TIME_TEXT = '2026-11-23T14:30';
const DATE_TIME_IN_WORDS = `${DATE_IN_WORDS} ${TIME_IN_WORDS}`;

describeSafeWriters([
  {
    name: 'formatDate',
    safe: safeFormatDate,
    attempt: tryFormatDate,
    goodArgs: [DATE_TEXT],
    expected: DATE_IN_WORDS,
    badArgs: [IMPOSSIBLE_DATE_TEXT],
  },
  {
    name: 'monthName',
    safe: safeMonthName,
    attempt: tryMonthName,
    goodArgs: [NOVEMBER],
    expected: NOVEMBER_NAME,
    badArgs: [NO_SUCH_MONTH],
  },
  {
    name: 'weekdayName',
    safe: safeWeekdayName,
    attempt: tryWeekdayName,
    goodArgs: [MONDAY],
    expected: MONDAY_NAME,
    badArgs: [NO_SUCH_WEEKDAY],
  },
  {
    name: 'spellTime',
    safe: safeSpellTime,
    attempt: trySpellTime,
    goodArgs: [TIME_TEXT],
    expected: TIME_IN_WORDS,
    badArgs: [NO_SUCH_TIME_TEXT],
  },
  {
    name: 'spellDateTime',
    safe: safeSpellDateTime,
    attempt: trySpellDateTime,
    goodArgs: [DATE_TIME_TEXT],
    expected: DATE_TIME_IN_WORDS,
    badArgs: [DATE_TEXT],
  },
]);
