import { Module } from '@nestjs/common';
import { OptionController } from './option.controller';
import { OptionService } from './option.service';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [OptionController],
  providers: [OptionService, PrismaService],
  exports: [OptionService]
})
export class OptionModule {}
