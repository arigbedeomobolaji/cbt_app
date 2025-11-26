// student-exam.controller.ts
import { Controller, Post, Body } from '@nestjs/common';
import { StudentExamService } from './student-exam.service';
import { SubmitExamDto } from './dto/submit-exam.dto';

@Controller('student-exam')
export class StudentExamController {
  constructor(private seService: StudentExamService) {}

  @Post('submit')
  async submit(@Body() data: SubmitExamDto) {
    return this.seService.submitExam(data.studentId, data.examId, data.answers);
  }
}
