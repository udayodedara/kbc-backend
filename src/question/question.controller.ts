import { Body, Controller, Get, Post } from '@nestjs/common';
import { QuestionService } from './question.service';
import { CreateQuestionDto } from './dto/create-question.dto';

@Controller('question')
export class QuestionController {
  constructor(private readonly questionService: QuestionService) {}

  @Get('list')
  async getQuestion() {
    return await this.questionService.getQuestion();
  }

  @Post('create')
  async createQuestion(@Body() data: CreateQuestionDto) {
    return await this.questionService.createQuestion(data);
  }
}
