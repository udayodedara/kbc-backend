import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateOptionDto } from './dto/create-option.dto';

@Injectable()
export class OptionService {
  constructor(private readonly prisma: PrismaService) {}

  async createOption(data: CreateOptionDto[]) {
    const options = await this.prisma.option.createMany({
      data: data.map((option) => ({
        title: option.title,
        questionId: option.questionId,
        creatorId: option.creatorId
      }))
    });
    return options;
  }
}
