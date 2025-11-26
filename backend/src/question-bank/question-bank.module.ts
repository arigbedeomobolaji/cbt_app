import { Module } from '@nestjs/common';
import { QuestionBankService } from './question-bank.service';
import { QuestionBankController } from './question-bank.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  providers: [QuestionBankService, PrismaService],
  controllers: [QuestionBankController],
})
export class QuestionBankModule {}
