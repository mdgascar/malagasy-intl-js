/** number-words: spec data → lookup tables → TypeScript constants. */
import type { Valued, Worded } from './spec-entries.ts';
import { constant } from '../emit-literals.ts';

interface WordsData {
  readonly zero: Worded;
  readonly units: readonly Valued[];
  readonly unitOneInCompound: Worded;
  readonly tens: readonly Valued[];
  readonly hundreds: readonly Valued[];
  readonly scales: readonly (Valued & { readonly maxCount?: number })[];
  readonly traditionalScales: readonly Valued[];
  readonly decimalSeparator: Worded;
  readonly joiners: Readonly<Record<'unitsBeforeTen' | 'belowThousand' | 'betweenGroups', Worded>>;
  readonly ordinals: {
    readonly first: Worded;
    readonly prefix: Worded;
    readonly prefixBeforeVowel: Worded;
    readonly vowels: readonly string[];
  };
  readonly limits: {
    readonly min: number;
    readonly maxTextLength: number;
    readonly maxWordsLength: number;
    readonly maxReadDigits: number;
  };
}

interface WordsTables {
  readonly zeroWord: string;
  readonly unitWords: readonly string[];
  readonly unitOneInCompound: string;
  readonly tenWords: readonly string[];
  readonly hundredWords: readonly string[];
  readonly scales: readonly Scale[];
  readonly traditionalScales: readonly Scale[];
  readonly decimalSeparator: string;
  readonly joinerUnitsBeforeTen: string;
  readonly joinerBelowThousand: string;
  readonly joinerBetweenGroups: string;
  readonly ordinalFirst: string;
  readonly ordinalPrefix: string;
  readonly ordinalPrefixBeforeVowel: string;
  readonly vowels: readonly string[];
  readonly minValue: number;
  readonly maxTextLength: number;
  readonly maxWordsLength: number;
  readonly maxReadDigits: number;
}

/**
 * A group word, the power of ten it stands for, and how many digits its count takes
 * (null for the largest group, whose count has no limit).
 */
interface Scale {
  readonly word: string;
  readonly exponent: number;
  readonly countDigits: number | null;
}

/** Place values of the digits each word table covers. */
const UNIT_STEP = 1;

const TEN_STEP = 10;

const HUNDRED_STEP = 100;

const DECIMAL_BASE = 10;

const POWER_OF_TEN = /^10*$/;

const ALL_NINES = /^9+$/;

/** Turns spec scales into exponents and count widths, checking they tile the digits with no gap. */
function scaleTable(scales: WordsData['scales']): Scale[] {
  const sorted = [...scales].sort((left, right) => left.value - right.value);
  return sorted.map(({ value, word, maxCount }, index) => {
    const digits = String(value);
    if (!POWER_OF_TEN.test(digits)) throw new Error(`scale ${word}: not a power of ten`);
    const exponent = digits.length - 1;
    const next = sorted[index + 1];
    if (maxCount === undefined) {
      if (next !== undefined) throw new Error(`scale ${word}: only the largest may omit maxCount`);
      return { word, exponent, countDigits: null };
    }
    const countDigits = String(maxCount).length;
    if (!ALL_NINES.test(String(maxCount))) throw new Error(`scale ${word}: maxCount not 9, 99, …`);
    if (next === undefined) throw new Error(`scale ${word}: the largest scale must omit maxCount`);
    if (value * DECIMAL_BASE ** countDigits !== next.value) {
      throw new Error(`scale ${word}: count does not reach ${next.word}`);
    }
    return { word, exponent, countDigits };
  });
}

/**
 * Turns the traditional scales (rule 12) into the same shape: one digit per power of ten, each
 * the next power up. The largest takes one digit too, so the table ends at 10¹⁹ − 1; longer
 * numbers are read with the standard scales instead.
 */
function traditionalScaleTable(scales: WordsData['traditionalScales']): Scale[] {
  const sorted = [...scales].sort((left, right) => left.value - right.value);
  return sorted.map(({ value, word }, index) => {
    const digits = String(value);
    if (!POWER_OF_TEN.test(digits))
      throw new Error(`traditional scale ${word}: not a power of ten`);
    const next = sorted[index + 1];
    if (next !== undefined && value * DECIMAL_BASE !== next.value) {
      throw new Error(`traditional scale ${word}: the next name is not 10 times larger`);
    }
    return { word, exponent: digits.length - 1, countDigits: 1 };
  });
}

/** Words indexed by digit (index 0 is ''), checked for gaps against the spec values. */
function indexedWords(entries: readonly Valued[], step: number): string[] {
  return ['', ...entries.map((entry) => entry.word)].map((word, digit) => {
    const expected = digit * step;
    const found = entries.find((entry) => entry.value === expected);
    if (digit > 0 && found?.word !== word) throw new Error(`spec gap at value ${String(expected)}`);
    return word;
  });
}

function wordsTables(data: WordsData): WordsTables {
  return {
    zeroWord: data.zero.word,
    unitWords: indexedWords(data.units, UNIT_STEP),
    unitOneInCompound: data.unitOneInCompound.word,
    tenWords: indexedWords(data.tens, TEN_STEP),
    hundredWords: indexedWords(data.hundreds, HUNDRED_STEP),
    scales: scaleTable(data.scales),
    traditionalScales: traditionalScaleTable(data.traditionalScales),
    decimalSeparator: data.decimalSeparator.word,
    joinerUnitsBeforeTen: data.joiners.unitsBeforeTen.word,
    joinerBelowThousand: data.joiners.belowThousand.word,
    joinerBetweenGroups: data.joiners.betweenGroups.word,
    ordinalFirst: data.ordinals.first.word,
    ordinalPrefix: data.ordinals.prefix.word,
    ordinalPrefixBeforeVowel: data.ordinals.prefixBeforeVowel.word,
    vowels: data.ordinals.vowels,
    minValue: data.limits.min,
    maxTextLength: data.limits.maxTextLength,
    maxWordsLength: data.limits.maxWordsLength,
    maxReadDigits: data.limits.maxReadDigits,
  };
}

export function emit(data: WordsData): string[] {
  const tables = wordsTables(data);
  return [
    constant('ZERO_WORD', tables.zeroWord),
    constant('UNIT_WORDS', tables.unitWords, 'Index = digit; index 0 is unused.'),
    constant('UNIT_ONE_IN_COMPOUND', tables.unitOneInCompound),
    constant('TEN_WORDS', tables.tenWords, 'Index = tens digit.'),
    constant('HUNDRED_WORDS', tables.hundredWords, 'Index = hundreds digit.'),
    constant('SCALES', tables.scales, 'Ascending; countDigits null = no limit.'),
    constant(
      'TRADITIONAL_SCALES',
      tables.traditionalScales,
      'Rule 12: one name per power of ten, ascending, each taking one digit.',
    ),
    constant('DECIMAL_SEPARATOR', tables.decimalSeparator),
    constant('JOINER_UNITS_BEFORE_TEN', tables.joinerUnitsBeforeTen),
    constant('JOINER_BELOW_THOUSAND', tables.joinerBelowThousand),
    constant('JOINER_BETWEEN_GROUPS', tables.joinerBetweenGroups),
    constant('MIN_VALUE', tables.minValue),
    constant('ORDINAL_FIRST', tables.ordinalFirst, 'Rule 14: the ordinal of 1.'),
    constant('ORDINAL_PREFIX', tables.ordinalPrefix),
    constant('ORDINAL_PREFIX_BEFORE_VOWEL', tables.ordinalPrefixBeforeVowel),
    constant('VOWELS', tables.vowels, 'Letters that take the short ordinal prefix.'),
    constant('MAX_TEXT_LENGTH', tables.maxTextLength, 'Longest decimal text read (rule 13).'),
    constant('MAX_WORDS_LENGTH', tables.maxWordsLength, 'Longest words text read by parseWords.'),
    constant('MAX_READ_DIGITS', tables.maxReadDigits, 'Most digits parseWords reads per part.'),
  ];
}
