import { z } from 'zod';
import { packageWeightSchema } from './index';

export const createCategorySchema = z.object({
  slug: z.string().trim().min(2).max(100),
  parentId: z.string().uuid().nullable().optional(),
  nameBn: z.string().trim().min(1).max(120),
  nameEn: z.string().trim().min(1).max(120),
  descriptionBn: z.string().optional(),
  descriptionEn: z.string().optional(),
  sortOrder: z.number().int().default(0),
});

export const createProductVariantSchema = z.object({
  sku: z.string().trim().min(2).max(64),
  netWeightG: packageWeightSchema,
  netVolumeMl: z.number().int().positive().optional(),
  shippingWeightG: z.number().int().positive(),
  price: z.number().positive(),
  salePrice: z.number().positive().optional(),
});

export const createProductSchema = z.object({
  slug: z.string().trim().min(2).max(140),
  primaryCategoryId: z.string().uuid(),
  brandName: z.string().trim().optional(),
  nameBn: z.string().trim().min(2).max(200),
  nameEn: z.string().trim().min(2).max(200),
  shortDescriptionBn: z.string().optional(),
  shortDescriptionEn: z.string().optional(),
  bstiRequired: z.boolean().default(false),
  bstiLicenceNo: z.string().optional(),
  bstiExpiresAt: z.string().datetime().optional(),
  organicCertified: z.boolean().default(false),
  organicExpiresAt: z.string().datetime().optional(),
  variants: z.array(createProductVariantSchema).min(1),
});

export function canPublishProduct(product: {
  bstiRequired: boolean;
  bstiLicenceNo?: string | null;
  bstiExpiresAt?: Date | null;
}): { ok: boolean; reason?: string } {
  if (!product.bstiRequired) return { ok: true };
  if (!product.bstiLicenceNo || !product.bstiExpiresAt) {
    return { ok: false, reason: 'BSTI licence number and expiry are required' };
  }
  if (product.bstiExpiresAt.getTime() <= Date.now()) {
    return { ok: false, reason: 'BSTI licence has expired' };
  }
  return { ok: true };
}
