import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { canPublishProduct } from '@organik/validation';

@Injectable()
export class CatalogService {
  constructor(private readonly prisma: PrismaService) {}

  async listCategories(locale = 'bn') {
    const categories = await this.prisma.category.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
      include: { translations: { where: { locale } } },
    });
    return categories;
  }

  async listActiveProducts(locale = 'bn') {
    return this.prisma.product.findMany({
      where: { status: 'ACTIVE' },
      include: {
        translations: { where: { locale } },
        variants: { where: { isActive: true }, orderBy: { netWeightG: 'asc' } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async publishProduct(productId: string) {
    const product = await this.prisma.product.findUnique({ where: { id: productId } });
    if (!product) throw new NotFoundException('Product not found');

    const check = canPublishProduct(product);
    if (!check.ok) {
      throw new BadRequestException(check.reason);
    }

    return this.prisma.product.update({
      where: { id: productId },
      data: { status: 'ACTIVE' },
    });
  }
}
