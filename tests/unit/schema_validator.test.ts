import { getParser, MIME_TYPE } from '@nodecfdi/cfdi-core';
import { XsdValidator } from 'libxml2-wasm';
import { describe, expect, test, vi } from 'vitest';
import { SchemaValidator } from '../../src/schema_validator.js';
import { Schemas } from '../../src/schemas.js';
import { fileContent, filePath } from '../../test_helpers/tests_utils.js';

describe('schema validators', () => {
  const utilCreateValidator = (file: string): SchemaValidator => {
    const contents = fileContent(filePath(file));

    return SchemaValidator.createFromString(contents);
  };

  test('construct using existing document', () => {
    const documentParse = getParser().parseFromString(
      fileContent(filePath('books-valid.xml')),
      MIME_TYPE.XML_TEXT,
    );
    const t = (): SchemaValidator => new SchemaValidator(documentParse);

    expect(t()).toBeInstanceOf(SchemaValidator);
  });

  test('constructor with empty string', () => {
    const t = (): SchemaValidator => SchemaValidator.createFromString('');

    expect(t).toThrow(Error);
    expect(t).toThrow('The xml contents is an empty string');
  });

  test('constructor with bad xml string', () => {
    const xmlString = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<book>',
      '    <tag>This element does not have a closing tag',
      '</book>',
    ].join('\n');
    const t = (): SchemaValidator => SchemaValidator.createFromString(xmlString);

    const expectedDetails = String.raw`{"message":"Opening and ending tag mismatch: \"tag\" != \"book\"","locator":{"lineNumber":3,"columnNumber":10}}`;

    expect(t).toThrow(Error);
    expect(t).toThrow(
      `The xml contents cannot be loaded: Cannot create a Document from xml string, errors: ${expectedDetails}`,
    );
  });

  test('validate with no schema', () => {
    const validator = utilCreateValidator('xml-without-schemas.xml');

    expect(validator.validate()).toBeTruthy();
  });

  test('validate with various whitespace in schema declaration', () => {
    const validator = utilCreateValidator(
      'books-valid-with-extra-whitespace-in-schema-declaration.xml',
    );
    const schemas = new Schemas();
    schemas.create('http://test.org/schemas/books', filePath('xsd/books.xsd', true));
    const valid = validator.validate(schemas);

    expect(validator.getLastError()).toBe('');
    expect(valid).toBeTruthy();
  });

  test('validate with not listed schema locations', () => {
    const validator = utilCreateValidator('not-listed-schemalocations.xml');
    const valid = validator.validate();

    expect(validator.getLastError()).toBe('');
    expect(valid).toBeTruthy();
  });

  test('validate with not even schema locations', () => {
    const validator = utilCreateValidator('not-even-schemalocations.xml');
    const valid = validator.validate();

    expect(validator.getLastError()).not.toBe('');
    expect(valid).toBeFalsy();
  });

  test('validate valid xml with schema', () => {
    const validator = utilCreateValidator('books-valid.xml');
    const schemas = new Schemas();
    schemas.create('http://test.org/schemas/books', filePath('xsd/books.xsd', true));
    const valid = validator.validate(schemas);

    expect(validator.getLastError()).toBe('');
    expect(valid).toBeTruthy();
  });

  test('validate valid xml with two schemas', () => {
    const validator = utilCreateValidator('ticket-valid.xml');
    const schemas = new Schemas();
    schemas.create('http://test.org/schemas/ticket', filePath('xsd/ticket.xsd', true));
    schemas.create('http://test.org/schemas/books', filePath('xsd/books.xsd', true));
    const valid = validator.validate(schemas);

    expect(validator.getLastError()).toBe('');
    expect(valid).toBeTruthy();
  });

  test('validate invalid xml only one schema', () => {
    const validator = utilCreateValidator('books-invalid.xml');
    const schemas = new Schemas();
    schemas.create('http://test.org/schemas/books', filePath('xsd/books.xsd', true));
    const valid = validator.validate(schemas);

    expect(validator.getLastError()).toContain("The attribute 'serie' is required but missing.");
    expect(valid).toBeFalsy();
  });

  test('validate invalid xml first schemas', () => {
    const validator = utilCreateValidator('ticket-invalid-ticket.xml');
    const schemas = new Schemas();
    schemas.create('http://test.org/schemas/ticket', filePath('xsd/ticket.xsd', true));
    schemas.create('http://test.org/schemas/books', filePath('xsd/books.xsd', true));
    const valid = validator.validate(schemas);

    expect(validator.getLastError()).toContain("The attribute 'notes' is required but missing");
    expect(valid).toBeFalsy();
  });

  test('validate invalid xml second schemas', () => {
    const validator = utilCreateValidator('ticket-invalid-book.xml');
    const schemas = new Schemas();
    schemas.create('http://test.org/schemas/ticket', filePath('xsd/ticket.xsd', true));
    schemas.create('http://test.org/schemas/books', filePath('xsd/books.xsd', true));
    const valid = validator.validate(schemas);

    expect(
      validator.getLastError().includes("The attribute 'serie' is required but missing"),
    ).toBeTruthy();
    expect(valid).toBeFalsy();
  });

  test('validate with schemas using local', () => {
    const validator = utilCreateValidator('books-valid.xml');
    const schemas = new Schemas();
    schemas.create(
      'http://test.org/schemas/books',
      filePath('xsd/books.xsd', true).replace('/', '\\'),
    );
    validator.validateWithSchemas(schemas);

    expect(true).toBeTruthy();
  });

  test('validate rethrows unexpected errors', () => {
    const validator = utilCreateValidator('books-valid.xml');
    const schemas = new Schemas();
    schemas.create('http://test.org/schemas/books', filePath('xsd/books.xsd', true));
    // non XmlValidateError cannot be produced with real xml, only by mocking libxml2-wasm
    const spy = vi.spyOn(XsdValidator.prototype, 'validate').mockImplementation(() => {
      throw new Error('boom');
    });
    try {
      expect(() => {
        validator.validateWithSchemas(schemas);
      }).toThrow('boom');
    } finally {
      spy.mockRestore();
    }
  });

  test('validate with empty schema', () => {
    const validator = utilCreateValidator('books-valid.xml');
    const schemas = new Schemas();
    schemas.create('http://test.org/schemas/books', filePath('empty.xsd'));

    const t = (): void => {
      validator.validateWithSchemas(schemas);
    };

    expect(t).toThrow(Error);
    expect(t).toThrow('Invalid XSD schema');
  });

  test('build schemas', () => {
    const expected = {
      'http://test.org/schemas/books': 'http://localhost:8999/xsd/books.xsd',
    };
    const validator = utilCreateValidator('books-valid.xml');
    const schemas = validator.buildSchemas();
    const retrieved: Record<string, string> = {};
    for (const schema of schemas.values()) {
      retrieved[schema.getNamespace()] = schema.getLocation();
    }

    expect(retrieved).toStrictEqual(expected);
  });

  test('build schemas form schema location value', () => {
    const validator = utilCreateValidator('books-valid.xml');
    const parts = [
      'uri:foo',
      'foo.xsd',
      '  uri:bar',
      '\nbar.xsd',
      '\turi:xee \r\n',
      '\nxee.xsd \r\n',
    ];
    const schemaLocationValue = parts.join(' ');
    const expectedParts = parts.map((x) => x.trim());
    const schemas = validator.buildSchemasFromSchemaLocationValue(schemaLocationValue);
    const retrievedParts: string[] = [];
    for (const schema of schemas.values()) {
      retrievedParts.push(schema.getNamespace(), schema.getLocation());
    }

    expect(retrievedParts).toStrictEqual(expectedParts);
  });

  test('build schemas without xml schema definition', () => {
    const validator = SchemaValidator.createFromString(
      '<?xml version="1.0" encoding="UTF-8"?>\n<root />',
    );
    const schemas = validator.buildSchemas();

    expect(schemas).toHaveLength(0);
  });

  // see https://github.com/eclipxe13/XmlSchemaValidator/issues/14
  test('build schemas from schema location value with leading and trailing white space', () => {
    const schemaLocationValue = '\n\n    uri:foo\n    foo.xsd\n    uri:bar\n    bar.xsd\n\n';
    const validator = SchemaValidator.createFromString('<x/>');
    const schemas = validator.buildSchemasFromSchemaLocationValue(schemaLocationValue);
    const retrieved = Array.from(
      schemas.values(),
      (schema) => `${schema.getNamespace()} ${schema.getLocation()}`,
    ).join(' ');

    expect(retrieved).toBe('uri:foo foo.xsd uri:bar bar.xsd');
  });
});
