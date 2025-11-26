import { Controller, Post, Body } from '@nestjs/common';
import { ExamsService } from './exams.service';
import { CreateExamDto } from './dto/create-exam.dto';
import { StartExamDto } from './dto/start-exam.dto';
import { Role } from 'src/common/enums/role.enum';
import { Roles } from 'src/common/decorators/roles.decorator';
import { User } from 'src/common/decorators/user.decorator';
import { CurrentUser } from 'src/common/types/currentuser.type';

@Controller('exam')
export class ExamsController {
  constructor(private examService: ExamsService) {}

  @Post('create')
  @Roles(Role.ADMIN, Role.SUPERADMIN)
  async create(
    @User('userId') admin: CurrentUser,
    @Body() data: CreateExamDto,
  ) {
    return this.examService.createExam({ ...data, createdBy: admin.userId });
  }

  @Post('start')
  async start(@Body() data: StartExamDto) {
    return this.examService.allocateQuestions(data.studentId, data.examId);
  }
}
