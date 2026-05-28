import { prisma } from '../src/lib/prisma';
import { compare } from 'bcryptjs';

async function testAuth() {
  console.log('🔐 Testing authentication...\n');

  // Get user from database
  const user = await prisma.user.findUnique({
    where: { email: 'admin@estoque.com' },
  });

  if (!user) {
    console.log('❌ User not found');
    return;
  }

  console.log('✅ User found:');
  console.log(` Email: ${user.email}`);
  console.log(` Name: ${user.name || 'N/A'}`);
  console.log(` Role: ${user.role}`);
  console.log(` Hash: ${user.password ? user.password.substring(0, 30) + '...' : 'N/A'}`);

  // Test password
  const password = 'password123';
  const isValid = user.password ? await compare(password, user.password) : false;

  console.log(`\n🔑 Password test: ${isValid ? '✅ VALID' : '❌ INVALID'}`);

  if (!isValid) {
    console.log('\n⚠️ Hash might be incompatible. Try re-seeding.');
  }

  await prisma.$disconnect();
}

testAuth().catch(console.error);
