import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

/**
 * Better-Auth Seed Script
 *
 * This script creates users using the better-auth compatible hash.
 * Run with: npx tsx db/seed-better-auth.ts
 */

const TEST_USERS = [
  {
    email: 'admin@estoque.com',
    name: 'Admin User',
    role: 'ADMIN',
  },
  {
    email: 'usuario@estoque.com',
    name: 'Regular User',
    role: 'USER',
  },
  {
    email: 'teste@estoque.com',
    name: 'Test User',
    role: 'USER',
  },
  {
    email: 'gerente@estoque.com',
    name: 'Gerente User',
    role: 'USER',
  },
  {
    email: 'estoquista@estoque.com',
    name: 'Estoquista User',
    role: 'USER',
  },
];

async function seed() {
  console.log('🌱 Starting Better-Auth seed...\n');

  try {
    // Clear existing users
    console.log('🗑️  Clearing existing users...');
    await prisma.user.deleteMany();
    console.log('   Users cleared.\n');

    // Create users with better-auth compatible hash
    console.log('👥 Creating test users with better-auth hash...');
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
        },
      });
      console.log(`   ✅ ${user.email} (${user.role})`);
    }

    console.log('\n🎉 Seed completed successfully!');
    console.log('\n🔐 Login credentials:');
    console.log('   Email: admin@estoque.com');
    console.log('   Password: password123');
    console.log('   (Same password for all users)\n');

    // Verify by querying back
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        role: true,
      },
    });

    console.log('📊 Verification:');
    console.log(`   Total users: ${users.length}`);
    users.forEach((user) => {
      console.log(`   - ${user.email} (${user.role})`);
    });

  } catch (error) {
    console.error('❌ Seed failed:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

seed()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  });
