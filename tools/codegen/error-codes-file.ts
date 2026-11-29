/** The generated errors.ts shared by every package: error codes, MalagasyIntlError and SafeParseResult. */
import type { ErrorDefinition } from '../lib/spec-files.ts';
import { GENERATED_HEADER, literal } from './emit-literals.ts';

export function errorsFile(errors: readonly ErrorDefinition[], specVersion: string): string {
  const codeUnion = errors.map((error) => literal(error.code)).join(' | ');
  const docs = errors.map((error) => ` * - \`${error.code}\`: ${error.description}`).join('\n');
  return `${GENERATED_HEADER}

/** Version of the shared spec this code was generated from. */
export const SPEC_VERSION = ${literal(specVersion)};

/**
 * Error code shared by every malagasy-intl language port.
 *
${docs}
 */
export type ErrorCode = ${codeUnion};

/**
 * Outcome of a \`safeParse…\` function: the value, or the error that would have been thrown.
 *
 * @example
 * \`\`\`ts
 * const result = safeParsePhone(input);
 * if (result.success) console.log(result.data);
 * else console.log(result.error.code);
 * \`\`\`
 */
export type SafeParseResult<T> =
  | { readonly success: true; readonly data: T }
  | { readonly success: false; readonly error: MalagasyIntlError };

/**
 * Error thrown by malagasy-intl functions. Check \`code\`, which is the same in every language.
 *
 * @example
 * \`\`\`ts
 * try {
 *   spell(-1);
 * } catch (error) {
 *   if (error instanceof MalagasyIntlError && error.code === 'OUT_OF_RANGE') {
 *     // handle it
 *   }
 * }
 * \`\`\`
 */
export class MalagasyIntlError extends Error {
  /** Always \`'MalagasyIntlError'\`. */
  override readonly name = 'MalagasyIntlError';
  /** Why the call failed; the same code in every language. */
  readonly code: ErrorCode;

  /**
   * Creates an error with a shared spec code.
   *
   * @param code - Shared spec error code.
   * @param message - Human-readable explanation, in English.
   */
  constructor(code: ErrorCode, message: string) {
    super(message);
    this.code = code;
  }

  /**
   * Makes \`instanceof MalagasyIntlError\` true for errors from any malagasy-intl package or build.
   *
   * @remarks Each package, and its ESM and CommonJS builds, has its own copy of this class,
   * so the check looks at the error's shape instead of its prototype chain.
   *
   * @param value - Any value, usually a caught error.
   * @returns \`true\` when \`value\` is an malagasy-intl error.
   */
  static override [Symbol.hasInstance](value: unknown): boolean {
    return value instanceof Error && value.name === 'MalagasyIntlError' && 'code' in value;
  }
}
`;
}
