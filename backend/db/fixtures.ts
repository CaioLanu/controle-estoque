import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Database Fixtures
 *
 * Utility functions for creating test data fixtures.
 * Use in tests or development.
 */

export const fixtures = {
  /**
   * Create a test user
   */
  async createUser({
    email = 'test@example.com',
    name = 'Test User',
    role = 'USER',
    password = 'password123',
  }: {
    email?: string;
    name?: string;
    role?: 'USER' | 'ADMIN';
    password?: string;
  } = {}) {
    const { hash } = await import('bcryptjs');
    const hashedPassword = await hash(password, 12);

    return prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
        role,
      },
    });
  },

  /**
   * Create a test product
   */
  async createProduct({
    nome = 'Produto Teste',
    codigo = 'TEST-001',
    precoInicial = 100,
    precoFinal = 120,
    estoque = 50,
  }: {
    nome?: string;
    codigo?: string;
    precoInicial?: number;
    precoFinal?: number;
    estoque?: number;
  } = {}) {
    return prisma.produto.create({
      data: {
        nome,
        codigo,
        precoInicial,
        precoFinal,
        estoque,
        lucrosSemana: JSON.stringify([]),
      },
    });
  },

  /**
   * Create multiple test products
   */
  async createProducts(count: number = 10) {
    const products = [];

    for (let i = 0; i < count; i++) {
      products.push(
        await this.createProduct({
          codigo: `TEST-${String(i).padStart(3, '0')}`,
          nome: `Produto Teste ${i + 1}`,
          precoInicial: parseFloat((Math.random() * 80 + 20).toFixed(2)),
          precoFinal: parseFloat((Math.random() * 40 + 100).toFixed(2)),
          estoque: Math.floor(Math.random() * 100) + 10,
        })
      );
    }

    return products;
  },

  /**
   * Clear all test data
   */
  async clearAll() {
    await prisma.produto.deleteMany();
    await prisma.user.deleteMany();
  },

  /**
   * Truncate specific tables
   */
  async truncate(table: 'users' | 'produtos' | 'all') {
    if (table === 'users' || table === 'all') {
      await prisma.user.deleteMany();
    }
    if (table === 'produtos' || table === 'all') {
      await prisma.produto.deleteMany();
    }
  },
};

/**
 * Seed database for development
 */
async function seed() {
  console.log('🔧 Running fixtures seed...');

  try {
    await fixtures.clearAll();
    console.log('   Cleared all data.');

    await fixtures.createUser({
      email: 'dev@estoque.com',
      name: 'Developer',
      role: 'ADMIN',
    });
    console.log('   Created admin user.');

    await fixtures.createProducts(5);
    console.log('   Created 5 test products.');

    console.log('\n✅ Fixtures seed completed!');
  } catch (error) {
    console.error('❌ Fixtures seed failed:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Run if executed directly
if (process.argv[1]?.includes('fixtures.ts')) {
  seed()
    .catch((e) => {
      console.error('Seed error:', e);
      process.exit(1);
    });
}
