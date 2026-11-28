import { describe, expect, test } from 'vitest';
import { Schema } from '../../src/schema.js';

describe('schema', () => {
  test('create object and read properties', () => {
    const schema = new Schema('a', 'b');
    expect(schema.getNamespace()).toBe('a');
    expect(schema.getLocation()).toBe('b');
  });
});
