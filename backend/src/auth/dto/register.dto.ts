// src/auth/dto/register.dto.ts

import { IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { Type } from 'class-transformer';
import { Role } from '@generated/prisma';

export class RegisterDto {
  @IsString({ message: 'Name must be a string' })
  name: string;

  @IsString({ message: 'Student ID must be a string' })
  studentId: string;

  @IsString({
    message: 'Password must be a string',
  })
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  password: string;

  @IsOptional()
  @IsEnum(Role, {
    message: `Role must be one of: ${Object.values(Role).join(', ')}`,
  })
  @Type(() => String) // ensures proper transformation if sent as JSON string
  role?: Role;
}
