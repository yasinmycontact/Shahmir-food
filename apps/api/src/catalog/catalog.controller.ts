import { Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CatalogService } from './catalog.service';

@ApiTags('Catalog')
@Controller('catalog')
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  @Get('categories')
  async getCategories(@Query('locale') locale = 'bn') {
    const data = await this.catalogService.listCategories(locale);
    return { success: true, data };
  }

  @Get('products')
  async getProducts(@Query('locale') locale = 'bn') {
    const data = await this.catalogService.listActiveProducts(locale);
    return { success: true, data };
  }

  @Patch('products/:id/publish')
  async publishProduct(@Param('id') id: string) {
    const data = await this.catalogService.publishProduct(id);
    return { success: true, data };
  }
}
