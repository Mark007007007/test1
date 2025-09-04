import { Controller, Get, Query, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';

@Controller('categorys')
export class CategoryController {
  @Post()
  create(@Body() createCategoryDto: CreateCategoryDto) {
    return 'This action adds a new category';
  }

  @Get()
  findAll(@Query() query: any) {
    return `This action returns all categorys (limit: ${query.limit} items)`;
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return `This action returns a #${id} category`;
  }
}
