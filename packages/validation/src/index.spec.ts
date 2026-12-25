import { describe, expect, it } from 'vitest';
import { bdPhoneSchema, normalizeBdPhone, packageWeightSchema } from './index';

describe('Bangladesh Phone Validation', () => {
  it('normalizes 01XXXXXXXXX to +8801XXXXXXXXX', () => {
    expect(normalizeBdPhone('01712345678')).toBe('+8801712345678');
    expect(bdPhoneSchema.parse('01812-345678')).toBe('+8801812345678');
  });

  it('accepts +8801XXXXXXXXX', () => {
    expect(bdPhoneSchema.parse('+8801912345678')).toBe('+8801912345678');
  });

  it('rejects invalid numbers', () => {
    expect(() => bdPhoneSchema.parse('01212345678')).toThrow();
    expect(() => bdPhoneSchema.parse('12345')).toThrow();
  });
});

describe('Packaging Weight Rule', () => {
  it('allows 500, 1000, 2000, 5000', () => {
    for (const w of [500, 1000, 2000, 5000]) {
      expect(packageWeightSchema.parse(w)).toBe(w);
    }
  });

  it('rejects weights below 500g or non-standard sizes', () => {
    expect(() => packageWeightSchema.parse(100)).toThrow();
    expect(() => packageWeightSchema.parse(250)).toThrow();
    expect(() => packageWeightSchema.parse(460)).toThrow();
  });
});
