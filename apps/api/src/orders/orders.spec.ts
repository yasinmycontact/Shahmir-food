import { describe, expect, it } from 'vitest';
import { calculateOrderTotals } from './pricing';
import { canTransitionOrder } from './order-state';

describe('Pricing Engine', () => {
  it('computes totals with coupon, VAT exclusive, and free delivery threshold', () => {
    const res = calculateOrderTotals({
      lines: [{ unitPrice: 1200, salePrice: 1000, qty: 2 }],
      couponDiscount: 200,
      vatPercent: 5,
      vatInclusive: false,
      deliveryFee: 80,
      freeDeliveryThreshold: 1500,
    });
    expect(res.subtotal).toBe(2000);
    expect(res.couponDiscount).toBe(200);
    expect(res.vatAmount).toBe(90);
    expect(res.deliveryFee).toBe(0);
    expect(res.grandTotal).toBe(1890);
  });

  it('never allows negative totals', () => {
    const res = calculateOrderTotals({
      lines: [{ unitPrice: 500, qty: 1 }],
      couponDiscount: 999,
      deliveryFee: 60,
    });
    expect(res.couponDiscount).toBe(500);
    expect(res.grandTotal).toBe(60);
  });
});

describe('Order State Machine', () => {
  it('enforces allowed transitions', () => {
    expect(canTransitionOrder('PENDING', 'CONFIRMED')).toBe(true);
    expect(canTransitionOrder('SHIPPED', 'CANCELLED')).toBe(false);
    expect(canTransitionOrder('DELIVERY_FAILED', 'CANCELLED')).toBe(true);
    expect(canTransitionOrder('DELIVERED', 'COMPLETED')).toBe(true);
  });
});
