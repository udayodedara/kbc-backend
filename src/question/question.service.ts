import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateQuestionDto } from './dto/create-question.dto';

@Injectable()
export class QuestionService {
  constructor(private readonly prisma: PrismaService) {}

  async getQuestion() {
    return this.prisma.question.findMany();
  }

  async createQuestion(data: CreateQuestionDto) {
    return this.prisma.question.create({
      data: {
        title: data.title,
        answer: data.answer,
        creatorId: data.creatorId,
        categoryId: data.categoryId,
        level: data.level,
        options: {
          create: data.options.map((option) => ({
            title: option,
            creatorId: data.creatorId
          }))
        }
      }
    });
  }
}
