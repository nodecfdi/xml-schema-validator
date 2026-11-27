import XmlSchemaValidatorError from './xml_schema_validator_error.js';

export default class XmlContentIsEmptyError extends XmlSchemaValidatorError {
  private constructor(message: string) {
    super(message);
  }

  public static create(): XmlContentIsEmptyError {
    return new XmlContentIsEmptyError('The xml contents is an empty string');
  }
}
