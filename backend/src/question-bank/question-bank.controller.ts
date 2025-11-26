// src/question-bank/question-bank.controller.ts
import {
  Controller,
  Post,
  Get,
  UseInterceptors,
  UploadedFile,
  Body,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { QuestionBankService } from './question-bank.service';
import { CreateQuestionBankDto } from './dto/create-question-bank.dto';
import { UploadCsvDto } from './dto/upload-csv.dto';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { User } from 'src/common/decorators/user.decorator';
import { Role } from 'src/common/enums/role.enum';
import { UseGuards } from '@nestjs/common';
import { CurrentUser } from 'src/common/types/currentuser.type';

@Controller('question-bank')
export class QuestionBankController {
  constructor(private qbService: QuestionBankService) {}

  @Post('upload')
  @Roles(Role.ADMIN, Role.SUPERADMIN)
  @UseInterceptors(FileInterceptor('file'))
  async uploadQuestionBank(
    @User('userId') admin: CurrentUser,
    @UploadedFile() file?: Express.Multer.File,
    @Body() data?: CreateQuestionBankDto & UploadCsvDto,
  ) {
    if (!data) throw new BadRequestException('Question bank data is required');

    return this.qbService.createQuestionBank(admin.userId, data, {
      buffer: file?.buffer,
      filePath: data.filePath,
    });
  }

  @Get()
  async listBanks() {
    return this.qbService.getAllBanks();
  }
}
