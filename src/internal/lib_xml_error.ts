import type { ErrorDetail } from 'libxml2-wasm';

export default class LibXmlError extends Error {
  private readonly errors: ErrorDetail[];

  /**
   * LibXmlException constructor
   */
  private constructor(message: string, errors: ErrorDetail[]) {
    if (errors.length === 0) {
      throw new Error('Errors array of LibXmlError is empty');
    }

    super(message);
    this.errors = errors;
  }

  public getErrors(): ErrorDetail[] {
    return this.errors;
  }

  /**
   * Create an instance with the provided information
   */
  public static create(message: string, errors: ErrorDetail[]): LibXmlError {
    return new LibXmlError(message, errors);
  }

  /**
   * Create a LibXmlException based on errors in libxml.
   * If found, chain all the error messages
   */
  public static createFromLibXml(
    errors?: ErrorDetail[],
    withThrown = false,
  ): LibXmlError | null {
    if (!errors || errors.length === 0) {
      return null;
    }

    const lastError = errors.at(-1)!;
    const error = this.create(
      `${lastError.message} Detail: { column: ${lastError.col}, line: ${lastError.line} }`,
      errors,
    );

    if (withThrown) {
      throw error;
    }

    return error;
  }
}
