import { auth } from '../src/lib/auth';

async function testSignUp() {
  console.log('🔐 Testing Better-Auth Sign Up...\n');

  try {
    // Test signUp with email/password
    const result = await auth.api.signUpEmail({
      body: {
        email: 'test@estoque.com',
        password: 'password123',
        name: 'Test User',
      },
    });

    console.log('✅ Sign up successful!');
    console.log('   User:', result.user?.email);
    console.log('   Session:', result.session ? 'active' : 'none');

  } catch (error: any) {
    console.error('❌ Sign up failed:', error.message);
    console.error(error);
  }
}

testSignUp().catch(console.error);
