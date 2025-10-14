import { Body, Controller, Get, Post } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';

@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get('list')
  async getList() {
    const list = await this.categoryService.getList();
    return list;
  }

  @Post('create')
  async create(@Body() body: CreateCategoryDto) {
    const createdCategory = await this.categoryService.create(body);
    return { message: 'Create category endpoint', data: createdCategory };
  }
}
