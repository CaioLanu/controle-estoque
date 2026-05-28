import { PrismaClient, Role } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

/**
 * Test Users Configuration
 * All users use the same password: 'password123' (hashed with bcrypt)
 */
const TEST_USERS = [
  {
    email: 'admin@estoque.com',
    name: 'Admin User',
    role: 'ADMIN' as Role,
  },
  {
    email: 'usuario@estoque.com',
    name: 'Regular User',
    role: 'USER' as Role,
  },
  {
    email: 'teste@estoque.com',
    name: 'Test User',
    role: 'USER' as Role,
  },
  {
    email: 'gerente@estoque.com',
    name: 'Gerente User',
    role: 'USER' as Role,
  },
  {
    email: 'estoquista@estoque.com',
    name: 'Estoquista User',
    role: 'USER' as Role,
  },
] as const;

/**
 * Sample Products Data
 */
const SAMPLE_PRODUCTS = [
  { nome: 'Notebook Dell', codigo: 'ELE-001', categoria: 'Eletrônicos' },
  { nome: 'Mouse Sem Fio', codigo: 'ELE-002', categoria: 'Eletrônicos' },
  { nome: 'Teclado Mecânico', codigo: 'ELE-003', categoria: 'Eletrônicos' },
  { nome: 'Monitor 24"', codigo: 'ELE-004', categoria: 'Eletrônicos' },
  { nome: 'Webcam HD', codigo: 'ELE-005', categoria: 'Eletrônicos' },
  { nome: 'Camiseta P', codigo: 'VES-001', categoria: 'Vestuário' },
  { nome: 'Camiseta M', codigo: 'VES-002', categoria: 'Vestuário' },
  { nome: 'Camiseta G', codigo: 'VES-003', categoria: 'Vestuário' },
  { nome: 'Calça Jeans', codigo: 'VES-004', categoria: 'Vestuário' },
  { nome: 'Tênis Esportivo', codigo: 'VES-005', categoria: 'Vestuário' },
  { nome: 'Cadeira Escritório', codigo: 'MOV-001', categoria: 'Móveis' },
  { nome: 'Mesa de Trabalho', codigo: 'MOV-002', categoria: 'Móveis' },
  { nome: 'Prateleira', codigo: 'MOV-003', categoria: 'Móveis' },
  { nome: 'Gaveteiro', codigo: 'MOV-004', categoria: 'Móveis' },
  { nome: 'Suporte Monitor', codigo: 'MOV-005', categoria: 'Móveis' },
  { nome: 'Livro JavaScript', codigo: 'LIV-001', categoria: 'Livros' },
  { nome: 'Livro TypeScript', codigo: 'LIV-002', categoria: 'Livros' },
  { nome: 'Livro React', codigo: 'LIV-003', categoria: 'Livros' },
  { nome: 'Livro Node.js', codigo: 'LIV-004', categoria: 'Livros' },
  { nome: 'Livro SQL', codigo: 'LIV-005', categoria: 'Livros' },
];

/**
 * Generate weekly profit data for last 8 weeks
 */
function generateWeeklyProfits(baseValue: number = 100) {
  const weeks: { semana: string; valor: number; quantidadeVendida: number }[] = [];
  const now = new Date();

  for (let i = 7; i >= 0; i--) {
    const weekDate = new Date(now);
    weekDate.setDate(weekDate.getDate() - (i * 7));

    // ISO week calculation
    weekDate.setDate(weekDate.getDate() - 1 - (weekDate.getDay() + 6) % 7);
    const weekNumber = Math.ceil(weekDate.getDate() / 7);
    const year = weekDate.getFullYear();
    const weekLabel = `${year}-W${String(weekNumber).padStart(2, '0')}`;

    const quantidadeVendida = Math.floor(Math.random() * 46) + 5;
    const valor = parseFloat((quantidadeVendida * baseValue * (Math.random() * 0.5 + 0.8)).toFixed(2));

    weeks.push({
      semana: weekLabel,
      valor,
      quantidadeVendida,
    });
  }

  return weeks;
}

/**
 * Create sample products for a user
 */
function createSampleProducts() {
  return SAMPLE_PRODUCTS.map((prod, index) => {
    const precoInicial = parseFloat((Math.random() * 80 + 20).toFixed(2));
    const precoFinal = parseFloat((precoInicial * (Math.random() * 0.3 + 1.1)).toFixed(2));

    return {
      nome: prod.nome,
      codigo: prod.codigo,
      precoInicial,
      precoFinal,
      estoque: Math.floor(Math.random() * 150) + 20,
      lucrosSemana: JSON.stringify(generateWeeklyProfits(precoFinal)),
    };
  });
}

async function seed() {
  console.log('🌱 Starting database seed...\n');

  try {
    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await prisma.produto.deleteMany();
    await prisma.user.deleteMany();
    console.log('   Existing data cleared.\n');

    // Create users
    console.log('👥 Creating test users...');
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
      console.log(`   ✅ ${user.email} (${user.role})`);
    }

    console.log('\n📦 Creating sample products...');
    const products = createSampleProducts();

    for (const product of products) {
      await prisma.produto.create({
        data: product,
      });
    }
    console.log(`   ✅ ${products.length} products created.`);

    // Summary
    const userCount = await prisma.user.count();
    const productCount = await prisma.produto.count();

    console.log('\n🎉 Seed completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - Users: ${userCount}`);
    console.log(`   - Products: ${productCount}`);
    console.log('\n🔐 Login credentials:');
    console.log('   - Email: admin@estoque.com');
    console.log('   - Password: password123');
    console.log('   (All users use the same password)');

  } catch (error) {
    console.error('❌ Seed failed:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Main execution
seed()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  });
