// import { PrismaClient } from "@prisma/client";
import { PrismaClient } from '../generated/prisma';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('admin123', 10);

  await prisma.user.create({
    data: {
      name: 'Admin User',
      studentId: 'ADMIN001',
      email: 'admin@navytech.edu.ng',
      password,
      role: 'ADMIN',
    },
  });

  console.log('Admin user created!');
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
