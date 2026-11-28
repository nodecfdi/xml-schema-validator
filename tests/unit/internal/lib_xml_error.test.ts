import type { ErrorDetail } from 'libxml2-wasm';
import { describe, expect, test } from 'vitest';
import { LibXmlError } from '../../../src/internal/lib_xml_error.js';

describe('lib xml error', () => {
  test('constructor with empty errors', () => {
    const t = (): LibXmlError => LibXmlError.create('foo', []);

    expect(t).toThrow('Errors array of LibXmlError is empty');
  });

  test('create from lib-xml without any error returns null', () => {
    expect(LibXmlError.createFromLibXml()).toBeNull();
  });

  test('create from lib xml with errors and throws', () => {
    const errors: ErrorDetail[] = [
      { message: 'Error1', level: 2, line: 1, col: 0 },
      { message: 'Error2', level: 2, line: 2, col: 4 },
    ];
    const functionWithErrorNotThrown = LibXmlError.createFromLibXml(errors, false);

    expect(functionWithErrorNotThrown).toBeInstanceOf(LibXmlError);
    expect(() => LibXmlError.createFromLibXml(errors, true)).toThrow(Error);
    expect(functionWithErrorNotThrown?.getErrors()).toStrictEqual(errors);
  });
});
