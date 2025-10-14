import { Module } from '@nestjs/common';
import { QuestionController } from './question.controller';
import { QuestionService } from './question.service';
import { PrismaService } from 'src/prisma.service';
import { OptionService } from 'src/option/option.service';

@Module({
  controllers: [QuestionController],
  providers: [QuestionService, PrismaService, OptionService]
})
export class QuestionModule {}
