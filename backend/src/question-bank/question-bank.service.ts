import {
  Injectable,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as csv from 'csv-parser';
import * as fs from 'fs';
import * as path from 'path';
import { Readable } from 'stream';
import { CreateQuestionBankDto } from './dto/create-question-bank.dto';

@Injectable()
export class QuestionBankService {
  constructor(private prisma: PrismaService) {}

  async createQuestionBank(
    adminId: number,
    data: CreateQuestionBankDto,
    options: { buffer?: Buffer; filePath?: string | undefined },
  ) {
    try {
      // 1️⃣ Ensure file exists and is CSV
      if (!options.buffer && !options.filePath) {
        throw new BadRequestException('No CSV file provided');
      }

      if (options.filePath && !options.filePath.endsWith('.csv')) {
        throw new BadRequestException('Only .csv files are allowed');
      }

      // 2️⃣ Get readable stream
      let stream: Readable;
      if (options.buffer) {
        stream = Readable.from(options.buffer.toString());
      } else if (options.filePath) {
        const resolvedPath = path.resolve(options.filePath);
        if (!fs.existsSync(resolvedPath)) {
          throw new BadRequestException('CSV file not found at the given path');
        }
        stream = fs.createReadStream(resolvedPath);
      }

      // 3️⃣ Parse CSV first
      const questions: any[] = [];
      await new Promise<void>((resolve, reject) => {
        stream
          .pipe(csv())
          .on('data', (row) => {
            console.log('Parsed Row:', row);
            // Skip if essential fields missing
            if (!row.text || !row.correct) return;

            // Dynamically collect all "option*" keys
            const options = Object.keys(row)
              .filter((key) => /^option/i.test(key)) // matches optionA, option1, etc.
              .map((key) => row[key]?.trim())
              .filter((opt) => !!opt);

            console.log({ options });
            if (options.length < 2) return; // must have at least 2 options

            questions.push({
              text: row.text.trim(),
              options,
              correct: row.correct.trim(),
            });
          })
          .on('end', () => resolve())
          .on('error', (err) => reject(err));
      });

      // 4️⃣ Validate parsed questions
      if (questions.length === 0) {
        throw new BadRequestException('CSV has no valid question data');
      }

      // 5️⃣ Transactional write (QuestionBank + Questions)
      const result = await this.prisma.$transaction(async (tx) => {
        const bank = await tx.questionBank.create({
          data: {
            title: data.title,
            courseCode: data.courseCode,
            session: data.session,
            semesterOrTerm: data.semesterOrTerm,
            targetLevels: data.targetLevels,
            targetDepartments: data.targetDepartments,
            createdBy: adminId,
          },
        });

        const formattedQuestions = questions.map((q) => ({
          ...q,
          questionBankId: bank.id,
        }));

        await tx.question.createMany({ data: formattedQuestions });

        return { bank, questionsCreated: formattedQuestions.length };
      });

      return {
        message: '✅ Question bank and questions created successfully',
        questionBank: result.bank,
        questionsCreated: result.questionsCreated,
      };
    } catch (error) {
      console.error('❌ Failed to process CSV:', error);

      if (error instanceof BadRequestException) throw error;
      throw new InternalServerErrorException(
        'An error occurred while processing the CSV file.',
      );
    }
  }

  async getAllBanks() {
    return this.prisma.questionBank.findMany({
      where: { isArchived: false },
      include: { questions: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
