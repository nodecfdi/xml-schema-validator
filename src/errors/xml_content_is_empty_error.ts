import XmlSchemaValidatorError from './xml_schema_validator_error.js';

export default class XmlContentIsEmptyError extends XmlSchemaValidatorError {
  public static create(): XmlContentIsEmptyError {
    return new XmlContentIsEmptyError('The xml contents is an empty string');
  }

  private constructor(message: string) {
    super(message);
  }
}
