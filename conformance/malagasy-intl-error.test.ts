/** MalagasyIntlError is generated into every package, so its behaviour is checked once for all of them. */
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';

type MalagasyIntlErrorClass = new (code: string, message: string) => Error & { code: string };

const packagesDir = fileURLToPath(new URL('../packages/', import.meta.url));
const packageNames = readdirSync(packagesDir);

describe.each(packageNames)('@mdgascar/%s MalagasyIntlError', async (name) => {
  const { MalagasyIntlError } = (await import(`@mdgascar/${name}`)) as {
    MalagasyIntlError: MalagasyIntlErrorClass;
  };

  test('keeps the shared code and name', () => {
    const error = new MalagasyIntlError('OUT_OF_RANGE', 'too big');
    expect(error).toMatchObject({
      name: 'MalagasyIntlError',
      code: 'OUT_OF_RANGE',
      message: 'too big',
    });
  });

  test('matches an MalagasyIntlError with instanceof', () => {
    expect(new MalagasyIntlError('INVALID_TYPE', 'x') instanceof MalagasyIntlError).toBe(true);
  });

  test('does not match a plain Error', () => {
    expect(new Error('x') instanceof MalagasyIntlError).toBe(false);
  });

  test('does not match an object that only looks like an MalagasyIntlError', () => {
    expect({ name: 'MalagasyIntlError', code: 'INVALID_TYPE' } instanceof MalagasyIntlError).toBe(
      false,
    );
  });
});

describe.each(packageNames)('@mdgascar/%s describeError', async (name) => {
  const { describeError } = (await import(`@mdgascar/${name}`)) as {
    describeError: (error: unknown, locale?: string) => string;
  };
  const CODE = 'INVALID_FORMAT';

  test('gives an English message by default', () => {
    expect(describeError(CODE)).toBe('This value is not written in a format we can read.');
  });

  test('gives a French message on request', () => {
    expect(describeError(CODE, 'fr')).toBe("Cette valeur n'est pas écrite dans un format lisible.");
  });

  test('takes an error as well as a code', () => {
    expect(describeError({ code: CODE })).toBe(describeError(CODE));
  });
});
