import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

/**
 * Better-Auth Final Seed Script
 *
 * This script creates users with the correct schema for better-auth.
 * Run with: npx tsx db/seed-better-auth-final.ts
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
  console.log('🌱 Starting Better-Auth Final Seed...\n');

  try {
    // Clear existing data
    console.log('🗑️ Clearing existing data...');
    await prisma.account.deleteMany();
    await prisma.session.deleteMany();
    await prisma.user.deleteMany();
    console.log('   Data cleared.\n');

    // Create users with better-auth compatible hash
    console.log('👥 Creating test users...');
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
          emailVerified: true, // Boolean for better-auth compatibility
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
        name: true,
        role: true,
        emailVerified: true,
      },
    });

    console.log('📊 Verification:');
    console.log(`   Total users: ${users.length}`);
    users.forEach((user) => {
      console.log(`   - ${user.email} (${user.role}) - Verified: ${user.emailVerified ? 'Yes' : 'No'}`);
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
