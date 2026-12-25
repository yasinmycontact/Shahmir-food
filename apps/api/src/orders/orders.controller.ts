import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { OrdersService, CreateOrderDto } from './orders.service';
import { OrderStatus } from './order-state';

@ApiTags('Orders')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async create(@Body() body: CreateOrderDto) {
    const data = await this.ordersService.createOrder(body);
    return { success: true, data };
  }

  @Get('track')
  async track(@Query('orderNumber') orderNumber: string, @Query('phone') phone: string) {
    const data = await this.ordersService.trackOrder(orderNumber, phone);
    return { success: true, data };
  }

  @Patch(':id/status')
  async updateStatus(
    @Param('id') id: string,
    @Body() body: { status: OrderStatus; note?: string },
  ) {
    const data = await this.ordersService.updateOrderStatus(id, body.status, undefined, body.note);
    return { success: true, data };
  }
}
