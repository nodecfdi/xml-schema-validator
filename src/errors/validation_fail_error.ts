import XmlSchemaValidatorError from './xml_schema_validator_error.js';

export default class ValidationFailError extends XmlSchemaValidatorError {
  private readonly _previous: Error;

  private constructor(message: string, previous: Error) {
    super(message);
    this._previous = previous;
  }

  public getPrevious(): Error {
    return this._previous;
  }

  public static create(previous: Error): ValidationFailError {
    return new ValidationFailError(`Schema validation failed: ${previous.message}`, previous);
  }
}
