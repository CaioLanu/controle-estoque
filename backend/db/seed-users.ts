import { PrismaClient, Role } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

/**
 * Test Users Fixtures
 *
 * Use this file to seed specific test users without products.
 * Run with: bun run db:seed:users
 */

interface TestUser {
  email: string;
  name: string;
  role: Role;
  password?: string;
}

const TEST_USERS: TestUser[] = [
  {
    email: 'admin@estoque.com',
    name: 'Administrador',
    role: 'ADMIN',
    password: 'password123',
  },
  {
    email: 'usuario@estoque.com',
    name: 'Usuário Padrão',
    role: 'USER',
    password: 'password123',
  },
  {
    email: 'teste@estoque.com',
    name: 'Usuário de Teste',
    role: 'USER',
    password: 'password123',
  },
  {
    email: 'gerente@estoque.com',
    name: 'Gerente',
    role: 'USER',
    password: 'password123',
  },
  {
    email: 'estoquista@estoque.com',
    name: 'Estoquista',
    role: 'USER',
    password: 'password123',
  },
];

async function seedUsers() {
  console.log('👥 Seeding test users...\n');

  try {
    // Clear existing users
    console.log('🗑️  Clearing existing users...');
    await prisma.user.deleteMany();
    console.log('   Users cleared.\n');

    // Create users
    console.log('Creating test users:');
    const hashedPassword = await hash('password123', 12);

    for (const userData of TEST_USERS) {
      const user = await prisma.user.create({
        data: {
          email: userData.email,
          name: userData.name,
          password: hashedPassword,
          role: userData.role,
        },
      });
      console.log(`   ✅ ${user.email} - ${user.role}`);
    }

    const userCount = await prisma.user.count();

    console.log('\n🎉 Users seed completed!');
    console.log(`   Total users: ${userCount}`);
    console.log('\n🔐 Credentials:');
    console.log('   Password: password123');
    console.log('   (Same for all users)\n');

  } catch (error) {
    console.error('❌ Seed users failed:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

seedUsers()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  });
