import { auth } from '../src/lib/auth';

/**
 * Test script for better-auth login
 * Run with: npx tsx test-login.ts
 */

async function testLogin() {
  console.log('🔐 Testing Better-Auth Login...\n');

  const testEmail = 'admin@estoque.com';
  const testPassword = 'password123';

  try {
    // Test signIn
    console.log(`Attempting login with: ${testEmail}`);
    const result = await auth.api.signInEmail({
      body: {
        email: testEmail,
        password: testPassword,
      },
    });

    console.log('✅ Login successful!');
    console.log('   User:', result.user?.email);
    console.log('   Session:', result.session ? 'active' : 'none');
    if (result.session) {
      console.log('   Token:', result.session.token?.substring(0, 20) + '...');
    }

  } catch (error: any) {
    console.error('❌ Login failed:', error.message);
    console.error('   Full error:', error);
  }

  console.log('\n---\n');

  // Also test signUp to verify the flow works
  try {
    console.log('Testing sign up flow...');
    const signUpResult = await auth.api.signUpEmail({
      body: {
        email: 'newuser@estoque.com',
        password: testPassword,
        name: 'New User',
      },
    });

    console.log('✅ Sign up successful!');
    console.log('   User:', signUpResult.user?.email);

  } catch (error: any) {
    console.error('❌ Sign up failed:', error.message);
  }
}

testLogin().catch(console.error);
