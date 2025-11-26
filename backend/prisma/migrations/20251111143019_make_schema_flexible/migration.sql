-- AlterTable
ALTER TABLE "Exam" ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "targetDepartments" TEXT[],
ADD COLUMN     "targetLevels" TEXT[],
ALTER COLUMN "passMark" DROP NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "department" TEXT,
ADD COLUMN     "level" TEXT;
