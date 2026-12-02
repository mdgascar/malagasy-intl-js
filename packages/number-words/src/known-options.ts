import { MalagasyIntlError } from './generated/error-codes.ts';

/**
 * @internal Refuses an option that does not exist, so a typo is never silently ignored.
 *
 * @param options - The options object the caller passed.
 * @param known - The option names the function takes.
 * @throws {@link MalagasyIntlError} INVALID_TYPE, naming the unknown options and the known ones.
 */
export function assertKnownOptions(options: object, known: readonly string[]): void {
  const unknown = Object.keys(options).filter((key) => !known.includes(key));
  if (unknown.length > 0) {
    throw new MalagasyIntlError(
      'INVALID_TYPE',
      `Unknown option ${unknown.join(', ')}: the options are ${known.join(', ')}.`,
    );
  }
}
