import { describeSafeWriters } from '../../../conformance/safe-writer-cases.ts';
import { safeFormatPhone, tryFormatPhone } from '../src/index.ts';

const NATIONAL_NUMBER = '0341234567';
const NATIONAL_FORMAT = 'national';
const NATIONAL_TEXT = '034 12 345 67';
const UNASSIGNED_NUMBER = '031 12 345 67';

describeSafeWriters([
  {
    name: 'formatPhone',
    safe: safeFormatPhone,
    attempt: tryFormatPhone,
    goodArgs: [NATIONAL_NUMBER, NATIONAL_FORMAT],
    expected: NATIONAL_TEXT,
    badArgs: [UNASSIGNED_NUMBER, NATIONAL_FORMAT],
  },
]);
