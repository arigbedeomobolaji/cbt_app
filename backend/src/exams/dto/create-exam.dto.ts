export class CreateExamDto {
  title: string;
  examType: string;
  questionBankId: number;
  questionCount: number;
  duration: number;
  totalMarks: number;
  passMark?: number;
  startTime: Date;
  endTime: Date;
  instructions?: string;
  targetLevels: string[];
  targetDepartments: string[];
  createdBy: number;
}
