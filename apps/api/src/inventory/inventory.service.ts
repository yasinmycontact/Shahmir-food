import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface StockBalanceSnapshot {
  physicalQty: number;
  reservedQty: number;
  expiredQty: number;
  blockedQty: number;
  damagedQty: number;
}

export function computeSellableStock(b: StockBalanceSnapshot): number {
  const sellable = b.physicalQty - b.reservedQty - (b.expiredQty + b.blockedQty + b.damagedQty);
  return Math.max(0, sellable);
}

@Injectable()
export class InventoryService {
  constructor(private readonly prisma: PrismaService) {}

  async reserveStock(orderId: string, variantId: string, qty: number, expiresAt: Date) {
    if (qty <= 0) throw new BadRequestException('Quantity must be positive');

    return this.prisma.$transaction(async (tx) => {
      const existing = await tx.stockReservation.findUnique({
        where: { orderId_variantId: { orderId, variantId } },
      });
      if (existing) return existing;

      const balance = await tx.stockBalance.findUnique({ where: { variantId } });
      if (!balance || computeSellableStock(balance) < qty) {
        throw new BadRequestException('Insufficient sellable stock');
      }

      await tx.stockBalance.update({
        where: { variantId },
        data: { reservedQty: { increment: qty } },
      });

      await tx.stockMovement.create({
        data: { variantId, type: 'RESERVE', qtyDelta: -qty, reason: `Order ${orderId}` },
      });

      return tx.stockReservation.create({
        data: { orderId, variantId, qty, status: 'ACTIVE', expiresAt },
      });
    });
  }

  async releaseReservation(orderId: string, variantId: string) {
    return this.prisma.$transaction(async (tx) => {
      const res = await tx.stockReservation.findUnique({
        where: { orderId_variantId: { orderId, variantId } },
      });
      if (!res || res.status !== 'ACTIVE') return res;

      await tx.stockBalance.update({
        where: { variantId },
        data: { reservedQty: { decrement: res.qty } },
      });

      await tx.stockMovement.create({
        data: { variantId, type: 'RELEASE', qtyDelta: res.qty, reason: `Release ${orderId}` },
      });

      return tx.stockReservation.update({
        where: { id: res.id },
        data: { status: 'RELEASED' },
      });
    });
  }
}
