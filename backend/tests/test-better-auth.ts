import { auth } from '../src/lib/auth';

async function testBetterAuth() {
  console.log('🔐 Testing Better-Auth configuration...\n');

  try {
    // Test if auth is configured correctly
    console.log('✅ Auth configuration loaded');
    console.log(`   Secret: ${auth.options.secret ? 'configured' : 'missing'}`);
    console.log(`   Email/Password: ${auth.options.emailAndPassword?.enabled ? 'enabled' : 'disabled'}`);

    // Test findUserByEmail
    console.log('\n📧 Testing findUserByEmail...');
    const user = await auth.api.getUserByEmail({
      body: { email: 'admin@estoque.com' },
    });

    if (user) {
      console.log('✅ User found:', user.email);
    } else {
      console.log('❌ User not found');
    }

    // Test password verification
    console.log('\n🔑 Testing password verification...');
    // This would require the actual signIn flow

  } catch (error: any) {
    console.error('❌ Error:', error.message);
    console.error(error);
  }
}

testBetterAuth().catch(console.error);
