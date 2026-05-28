import { auth } from '../src/lib/auth';

async function testSignIn() {
  console.log('🔐 Testing Better-Auth Sign In...\n');

  try {
    // Test signIn with email/password
    const result = await auth.api.signInEmail({
      body: {
        email: 'admin@estoque.com',
        password: 'password123',
      },
    });

    console.log('✅ Sign in successful!');
    console.log('   User:', result.user?.email);
    console.log('   Session:', result.session ? 'active' : 'none');

  } catch (error: any) {
    console.error('❌ Sign in failed:', error.message);

    if (error.message.includes('Invalid credentials')) {
      console.log('\n⚠️  Credentials error - check password hash');
    } else if (error.message.includes('User not found')) {
      console.log('\n⚠️  User not found in database');
    }
  }
}

testSignIn().catch(console.error);
