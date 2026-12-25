export interface PricingLineInput {
  unitPrice: number;
  salePrice?: number | null;
  qty: number;
}

export interface PricingResult {
  subtotal: number;
  couponDiscount: number;
  vatAmount: number;
  deliveryFee: number;
  grandTotal: number;
}

export function roundBdt(amount: number): number {
  return Math.round(amount * 100) / 100;
}

/**
 * Server-only pricing order:
 * 1. Base / best single product-level offer
 * 2. Coupon discount on eligible subtotal
 * 3. VAT on discounted product subtotal (inclusive or exclusive)
 * 4. Delivery fee (free if post-coupon subtotal >= freeDeliveryThreshold)
 */
export function calculateOrderTotals(params: {
  lines: PricingLineInput[];
  couponDiscount?: number;
  vatPercent?: number;
  vatInclusive?: boolean;
  deliveryFee?: number;
  freeDeliveryThreshold?: number | null;
}): PricingResult {
  const rawSubtotal = params.lines.reduce((sum, line) => {
    const effective = line.salePrice && line.salePrice < line.unitPrice ? line.salePrice : line.unitPrice;
    return sum + effective * line.qty;
  }, 0);

  const subtotal = roundBdt(rawSubtotal);
  const couponDiscount = roundBdt(Math.min(subtotal, Math.max(0, params.couponDiscount ?? 0)));
  const discountedSubtotal = roundBdt(Math.max(0, subtotal - couponDiscount));

  const vatRate = (params.vatPercent ?? 0) / 100;
  const vatAmount = params.vatInclusive
    ? roundBdt(discountedSubtotal - discountedSubtotal / (1 + vatRate))
    : roundBdt(discountedSubtotal * vatRate);

  const qualifiesFreeDelivery =
    params.freeDeliveryThreshold != null && discountedSubtotal >= params.freeDeliveryThreshold;
  const deliveryFee = qualifiesFreeDelivery ? 0 : roundBdt(Math.max(0, params.deliveryFee ?? 0));

  const grandTotal = params.vatInclusive
    ? roundBdt(discountedSubtotal + deliveryFee)
    : roundBdt(discountedSubtotal + vatAmount + deliveryFee);

  return { subtotal, couponDiscount, vatAmount, deliveryFee, grandTotal };
}
