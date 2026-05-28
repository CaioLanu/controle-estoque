import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

const TEST_USERS = [
  { email: 'admin@estoque.com', name: 'Admin User', role: 'ADMIN' },
  { email: 'usuario@estoque.com', name: 'Regular User', role: 'USER' },
  { email: 'teste@estoque.com', name: 'Test User', role: 'USER' },
  { email: 'gerente@estoque.com', name: 'Gerente User', role: 'USER' },
  { email: 'estoquista@estoque.com', name: 'Estoquista User', role: 'USER' },
];

async function seed() {
  console.log('🌱 Starting Better-Auth Complete Seed...\n');
  try {
    console.log('🗑️ Clearing existing data...');
    await prisma.account.deleteMany();
    await prisma.session.deleteMany();
    await prisma.user.deleteMany();
    console.log('   Data cleared.\n');

    console.log('👥 Creating test users with credential accounts...');
    const password = 'password123';
    const hashedPassword = await hash(password, 12);
    console.log(`   Using hash: ${hashedPassword.substring(0, 30)}...\n`);

    for (const userData of TEST_USERS) {
      const user = await prisma.user.create({
        data: {
          email: userData.email,
          name: userData.name,
          password: hashedPassword,
          role: userData.role as any,
          emailVerified: true,
        },
      });

      // better-auth expects: providerId="credential", accountId=email
      await prisma.account.create({
        data: {
          userId: user.id,
          providerId: 'credential',
          accountId: user.email,
          password: hashedPassword,
        },
      });
      console.log(`   ✅ ${user.email} - Account created`);
    }

    console.log('\n🎉 Seed completed!');
    console.log('🔐 Login: admin@estoque.com / password123\n');
  } catch (error) {
    console.error('❌ Seed failed:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

seed().catch(console.error);
