import { describe, expect, it } from 'vitest';
import { computeSellableStock } from './inventory.service';

describe('InventoryService', () => {
  it('computes sellable stock without negative values', () => {
    expect(
      computeSellableStock({
        physicalQty: 100,
        reservedQty: 20,
        expiredQty: 5,
        blockedQty: 5,
        damagedQty: 10,
      }),
    ).toBe(60);

    expect(
      computeSellableStock({
        physicalQty: 10,
        reservedQty: 8,
        expiredQty: 5,
        blockedQty: 0,
        damagedQty: 0,
      }),
    ).toBe(0);
  });
});
