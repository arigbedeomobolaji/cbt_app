// exam.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ExamsService {
  constructor(private prisma: PrismaService) {}

  async createExam(data: any) {
    return this.prisma.exam.create({ data });
  }

  async allocateQuestions(studentId: number, examId: number) {
    const exam = await this.prisma.exam.findUnique({
      where: { id: examId },
      include: { bank: { include: { questions: true } } },
    });
    if (!exam) throw new Error('Exam not found');

    const shuffled = exam.bank.questions.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, exam.questionCount);

    const studentQuestions = selected.map((q) => ({
      studentId,
      examId,
      questionId: q.id,
    }));
    await this.prisma.studentExamQuestion.createMany({
      data: studentQuestions,
    });
    return selected;
  }
}
