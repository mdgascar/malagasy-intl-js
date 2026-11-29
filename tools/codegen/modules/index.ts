/** Picks the emitter for a spec module; modules without one get a generic data constant. */
import * as numberWords from './number-words.ts';
import * as phoneNumber from './phone-number.ts';
import * as ariary from './ariary.ts';
import * as dateTime from './date-time.ts';
import { constant, GENERATED_HEADER } from '../emit-literals.ts';

const EMITTERS: Readonly<Record<string, (data: never) => string[]>> = {
  'number-words': numberWords.emit,
  'phone-number': phoneNumber.emit,
  ariary: ariary.emit,
  'date-time': dateTime.emit,
};

/** The generated file of each module, named after what its data describes. */
const DATA_FILE_NAMES: Readonly<Record<string, string>> = {
  'number-words': 'word-tables.ts',
  'phone-number': 'numbering-plan.ts',
  ariary: 'currency-format.ts',
  'date-time': 'date-formats.ts',
};

const FALLBACK_DATA_FILE_NAME = 'spec-data.ts';

/**
 * The file name the data of `module` is generated into.
 *
 * @example
 * dataFileName('number-words'); // 'word-tables.ts'
 */
export function dataFileName(module: string): string {
  return DATA_FILE_NAMES[module] ?? FALLBACK_DATA_FILE_NAME;
}

export function dataFile(module: string, data: unknown, specVersion: string): string {
  const emit = EMITTERS[module];
  const body = emit === undefined ? [constant('DATA', data)] : emit(data as never);
  return (
    [
      GENERATED_HEADER,
      `// From spec/modules/${module}/data.yaml, spec ${specVersion}.`,
      ...body,
    ].join('\n\n') + '\n'
  );
}
