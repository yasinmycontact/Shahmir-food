import { describe, expect, it } from 'vitest';
import { canPublishProduct, createProductSchema } from './catalog';

describe('Catalog Rules', () => {
  it('blocks publishing when BSTI is required but missing or expired', () => {
    expect(canPublishProduct({ bstiRequired: true }).ok).toBe(false);
    expect(
      canPublishProduct({
        bstiRequired: true,
        bstiLicenceNo: 'BSTI-123',
        bstiExpiresAt: new Date('2020-01-01'),
      }).ok,
    ).toBe(false);
    expect(
      canPublishProduct({
        bstiRequired: true,
        bstiLicenceNo: 'BSTI-123',
        bstiExpiresAt: new Date('2030-01-01'),
      }).ok,
    ).toBe(true);
  });

  it('validates product creation with 500g-5kg variants', () => {
    const parsed = createProductSchema.parse({
      slug: 'pure-mustard-oil',
      primaryCategoryId: '11111111-1111-1111-1111-111111111111',
      nameBn: 'খাঁটি সরিষার তেল',
      nameEn: 'Pure Mustard Oil',
      variants: [
        { sku: 'MO-1000', netWeightG: 1000, shippingWeightG: 1100, price: 450 },
      ],
    });
    expect(parsed.variants[0].netWeightG).toBe(1000);
  });
});
