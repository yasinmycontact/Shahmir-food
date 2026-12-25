import { z } from 'zod';

/**
 * Normalizes Bangladesh mobile numbers:
 * Accepts 01XXXXXXXXX or +8801XXXXXXXXX (or 8801XXXXXXXXX)
 * Stores canonical +8801XXXXXXXXX format.
 */
export function normalizeBdPhone(input: string): string {
  const cleaned = input.replace(/[\s-]/g, '');
  if (/^01[3-9]\d{8}$/.test(cleaned)) {
    return `+88${cleaned}`;
  }
  if (/^8801[3-9]\d{8}$/.test(cleaned)) {
    return `+${cleaned}`;
  }
  if (/^\+8801[3-9]\d{8}$/.test(cleaned)) {
    return cleaned;
  }
  throw new Error('Invalid Bangladesh mobile number');
}

export const bdPhoneSchema = z
  .string()
  .trim()
  .refine((val) => {
    try {
      normalizeBdPhone(val);
      return true;
    } catch {
      return false;
    }
  }, 'Valid Bangladesh mobile number required (01XXXXXXXXX or +8801XXXXXXXXX)')
  .transform((val) => normalizeBdPhone(val));

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: bdPhoneSchema,
  email: z.string().trim().email().optional().or(z.literal('')),
  password: z.string().min(8).max(128),
  marketingConsent: z.boolean().optional().default(false),
});

export const loginSchema = z.object({
  identifier: z.string().trim().min(3),
  password: z.string().min(1),
  totpCode: z.string().trim().length(6).optional(),
});

export const packageWeightSchema = z
  .number()
  .int()
  .refine((w) => [500, 1000, 2000, 5000].includes(w), {
    message: 'Net weight must be 500g, 1000g, 2000g, or 5000g',
  });

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export * from './catalog';
