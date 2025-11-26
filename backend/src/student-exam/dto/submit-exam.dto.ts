// submit-exam.dto.ts
export class SubmitExamDto {
  studentId: number;
  examId: number;
  answers: { questionId: number; answer: string }[];
}
