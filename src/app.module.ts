import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { CategoryModule } from './category/category.module';
import { QuestionModule } from './question/question.module';
import { OptionModule } from './option/option.module';

@Module({
  imports: [UserModule, CategoryModule, QuestionModule, OptionModule],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
