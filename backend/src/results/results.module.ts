import { Module } from '@nestjs/common';
import { ResultsService } from './results.service';
import { ResultsController } from './results.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  providers: [ResultsService, PrismaService],
  controllers: [ResultsController],
})
export class ResultsModule {}
