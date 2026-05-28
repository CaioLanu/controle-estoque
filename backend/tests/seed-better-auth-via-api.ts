import { auth } from './src/lib/auth';

const TEST_USERS = [
  { email: 'admin@estoque.com', name: 'Admin User', role: 'ADMIN' },
  { email: 'usuario@estoque.com', name: 'Regular User', role: 'USER' },
  { email: 'teste@estoque.com', name: 'Test User', role: 'USER' },
  { email: 'gerente@estoque.com', name: 'Gerente User', role: 'USER' },
  { email: 'estoquista@estoque.com', name: 'Estoquista User', role: 'USER' },
];

async function seed() {
  console.log('🌱 Starting Better-Auth Seed via API...\n');
  
  try {
    const password = 'password123';
    
    for (const userData of TEST_USERS) {
      try {
        await auth.api.signUpEmail({
          body: {
            email: userData.email,
            password,
            name: userData.name,
          },
        });
        console.log(`   ✅ ${userData.email} - Created via API`);
      } catch (error: any) {
        console.log(`   ⚠️  ${userData.email} - ${error.message || 'Error'}`);
      }
    }
    
    console.log('\n🎉 Seed completed!');
    console.log('🔐 Login: admin@estoque.com / password123\n');
  } catch (error) {
    console.error('❌ Seed failed:', error);
    throw error;
  }
}

seed().catch(console.error);
