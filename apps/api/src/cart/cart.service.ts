import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CartService {
  constructor(private readonly prisma: PrismaService) {}

  async getOrCreateCart(guestKey: string) {
    let cart = await this.prisma.cart.findUnique({
      where: { guestKey },
      include: { items: true },
    });
    if (!cart) {
      cart = await this.prisma.cart.create({
        data: { guestKey },
        include: { items: true },
      });
    }
    return cart;
  }

  async addItem(guestKey: string, variantId: string, qty: number) {
    const cart = await this.getOrCreateCart(guestKey);
    return this.prisma.cartItem.upsert({
      where: { cartId_variantId: { cartId: cart.id, variantId } },
      update: { qty: { increment: qty } },
      create: { cartId: cart.id, variantId, qty },
    });
  }
}
