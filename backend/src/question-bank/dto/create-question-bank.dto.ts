// src/question-bank/dto/create-question-bank.dto.ts
import { IsString, IsOptional, IsArray } from 'class-validator';

export class CreateQuestionBankDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  courseCode?: string;

  @IsString()
  session: string; // e.g., "2025/2026"

  @IsOptional()
  @IsString()
  semesterOrTerm?: string;

  @IsArray()
  @IsString({ each: true })
  targetLevels: string[];

  @IsArray()
  @IsString({ each: true })
  targetDepartments: string[];
}
