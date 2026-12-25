import { Module } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { AuthModule } from './auth/auth.module';
import { CatalogModule } from './catalog/catalog.module';
import { OrdersModule } from './orders/orders.module';
import { CartModule } from './cart/cart.module';

@Module({
  imports: [AuthModule, CatalogModule, OrdersModule, CartModule],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class AppModule {}
