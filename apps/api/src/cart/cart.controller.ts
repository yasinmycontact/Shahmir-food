import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CartService } from './cart.service';

@ApiTags('Cart')
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  async getCart(@Query('guestKey') guestKey: string) {
    const data = await this.cartService.getOrCreateCart(guestKey);
    return { success: true, data };
  }

  @Post('items')
  async addItem(@Body() body: { guestKey: string; variantId: string; qty: number }) {
    const data = await this.cartService.addItem(body.guestKey, body.variantId, body.qty);
    return { success: true, data };
  }
}
