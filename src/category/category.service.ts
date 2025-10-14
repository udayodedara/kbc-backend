import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoryService {
  constructor(private prisma: PrismaService) {}

  async getList() {
    const list = await this.prisma.category.findMany();
    return list;
  }

  async create(data: CreateCategoryDto) {
    const createdCategory = await this.prisma.category.create({
      data: {
        name: data.name,
        creatorId: data.creatorId
      }
    });
    return createdCategory;
  }
}
