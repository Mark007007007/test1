import { Controller, Get, Query, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';

@Controller('products')
export class ProductController {
  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return 'This action adds a new Product';
  }

  @Get()
  findAll(@Query() query: any) {
    return `This action returns all Products (limit: ${query.limit} items)`;
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return `This action returns a #${id} Product`;
  }
}
