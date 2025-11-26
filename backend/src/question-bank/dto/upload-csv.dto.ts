// src/question-bank/dto/upload-csv.dto.ts
import { IsOptional, IsString } from 'class-validator';

export class UploadCsvDto {
  @IsOptional()
  @IsString()
  filePath?: string; // optional, only for local dev testing
}
