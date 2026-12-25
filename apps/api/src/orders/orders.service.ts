import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { calculateOrderTotals } from './pricing';
import { canTransitionOrder, OrderStatus } from './order-state';
import { normalizeBdPhone } from '@organik/validation';

export interface CreateOrderDto {
  customerName: string;
  customerPhone: string;
  shippingAddr: string;
  paymentMethod?: 'COD' | 'SSLCOMMERZ';
  idempotencyKey?: string;
  items: {
    variantId: string;
    nameBn: string;
    sku: string;
    sizeLabel: string;
    unitPrice: number;
    qty: number;
  }[];
}

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async createOrder(dto: CreateOrderDto) {
    if (!dto.items || dto.items.length === 0) {
      throw new BadRequestException('Order must contain at least one item');
    }

    const phone = normalizeBdPhone(dto.customerPhone);

    if (dto.idempotencyKey) {
      const existing = await this.prisma.idempotencyKey.findUnique({
        where: { key: dto.idempotencyKey },
      });
      if (existing) {
        return existing.response;
      }
    }

    const totals = calculateOrderTotals({
      lines: dto.items.map((i) => ({ unitPrice: i.unitPrice, qty: i.qty })),
      deliveryFee: 80,
      freeDeliveryThreshold: 1500,
    });

    const orderNumber = `ORG-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    const order = await this.prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          orderNumber,
          customerName: dto.customerName,
          customerPhone: phone,
          shippingAddr: dto.shippingAddr,
          paymentMethod: dto.paymentMethod ?? 'COD',
          subtotal: totals.subtotal,
          couponDiscount: totals.couponDiscount,
          vatAmount: totals.vatAmount,
          deliveryFee: totals.deliveryFee,
          grandTotal: totals.grandTotal,
          items: {
            create: dto.items.map((i) => ({
              variantId: i.variantId,
              nameBn: i.nameBn,
              sku: i.sku,
              sizeLabel: i.sizeLabel,
              unitPrice: i.unitPrice,
              qty: i.qty,
              lineTotal: i.unitPrice * i.qty,
            })),
          },
          history: {
            create: {
              fromState: null,
              toState: 'PENDING',
              note: 'Order placed',
            },
          },
        },
        include: { items: true },
      });

      if (dto.idempotencyKey) {
        await tx.idempotencyKey.create({
          data: {
            key: dto.idempotencyKey,
            response: { orderNumber: created.orderNumber, id: created.id },
          },
        });
      }

      return created;
    });

    return order;
  }

  async trackOrder(orderNumber: string, phone: string) {
    const normalizedPhone = normalizeBdPhone(phone);
    const order = await this.prisma.order.findFirst({
      where: { orderNumber, customerPhone: normalizedPhone },
      include: {
        items: true,
        history: { orderBy: { createdAt: 'asc' } },
      },
    });
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }

  async updateOrderStatus(orderId: string, toState: OrderStatus, actorId?: string, note?: string) {
    const order = await this.prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new NotFoundException('Order not found');

    if (!canTransitionOrder(order.orderStatus as OrderStatus, toState)) {
      throw new BadRequestException(`Cannot transition from ${order.orderStatus} to ${toState}`);
    }

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.order.update({
        where: { id: orderId },
        data: { orderStatus: toState },
      });
      await tx.orderStatusHistory.create({
        data: {
          orderId,
          fromState: order.orderStatus,
          toState,
          actorId,
          note,
        },
      });
      return updated;
    });
  }
}
