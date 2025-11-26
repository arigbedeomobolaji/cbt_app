// student-exam.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class StudentExamService {
  constructor(private prisma: PrismaService) {}

  async submitExam(
    studentId: number,
    examId: number,
    answers: { questionId: number; answer: string }[],
  ) {
    for (const ans of answers) {
      await this.prisma.studentExamQuestion.updateMany({
        where: { studentId, examId, questionId: ans.questionId },
        data: { answer: ans.answer, submitted: true },
      });
    }

    const studentQuestions = await this.prisma.studentExamQuestion.findMany({
      where: { studentId, examId },
      include: { question: true },
    });

    let score = 0;
    studentQuestions.forEach((sq) => {
      if (sq.answer === sq.question.correct) score += 1;
    });

    await this.prisma.result.upsert({
      where: { userId_examId: { userId: studentId, examId } },
      update: { score, submitted: true },
      create: { userId: studentId, examId, score, submitted: true },
    });

    return { score, total: studentQuestions.length };
  }
}
