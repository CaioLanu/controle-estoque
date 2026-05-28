import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';
import { exit } from 'process';

const prisma = new PrismaClient();

// Helper to generate weekly sales data (last 8 weeks)
function generateWeeklySales() {
  const weeks: { semana: string; valor: number; quantidadeVendida: number }[] = [];
  const now = new Date();

  for (let i = 7; i >= 0; i--) {
    const weekDate = new Date(now);
    weekDate.setDate(weekDate.getDate() - (i * 7));
    const weekNumber = Math.floor(weekDate.getDate() / 7) + 1;
    const year = weekDate.getFullYear();
    const weekLabel = `${year}-W${String(weekNumber).padStart(2, '0')}`;

    // Random sales between 5-50 units
    const quantidadeVendida = Math.floor(Math.random() * 46) + 5;
    // Revenue based on quantity sold (random price between 10-100)
    const valor = parseFloat((quantidadeVendida * (Math.random() * 90 + 10)).toFixed(2));

    weeks.push({
      semana: weekLabel,
      valor,
      quantidadeVendida,
    });
  }

  return weeks;
}

// Generate 10 sample products per user
function generateProducts(userName: string, userId: string) {
  const categories = ['Electronics', 'Clothing', 'Home', 'Sports', 'Books'];
  const products = [];

  for (let i = 1; i <= 10; i++) {
    const category = categories[i % 5];
    const precoInicial = parseFloat((Math.random() * 80 + 10).toFixed(2));
    const precoFinal = parseFloat((precoInicial + Math.random() * 20 + 5).toFixed(2));
    const estoque = Math.floor(Math.random() * 200) + 10;

    products.push({
      id: `prod-${userName}-${i}`,
      nome: `${category} Product ${i}`,
      codigo: `${userName.toUpperCase().slice(0, 3)}-PROD-${String(i).padStart(3, '0')}`,
      precoInicial,
      precoFinal,
      estoque,
      lucrosSemana: JSON.stringify(generateWeeklySales()),
    });
  }

  return products;
}

async function main() {
  console.log('🌱 Starting seed...');

  // Clear existing data
  console.log('🗑️  Clearing existing data...');
  await prisma.produto.deleteMany();
  await prisma.user.deleteMany();

  // Create 5 test users
  const users = [];
  const hashedPassword = await hash('password123', 12);

  for (let i = 1; i <= 5; i++) {
    const user = await prisma.user.create({
      data: {
        id: `user-${i}`,
        email: `user${i}@test.com`,
        name: `Test User ${i}`,
        password: hashedPassword,
        role: i === 1 ? 'ADMIN' : 'USER',
      },
    });
    users.push(user);
    console.log(`✅ Created user: ${user.email}`);
  }

  // Create 10 products for each user
  let totalProducts = 0;
  for (const user of users) {
    const userName = (user.name || 'user').toLowerCase().replace(' ', '-');
    const products = generateProducts(userName, user.id);

    for (const product of products) {
      await prisma.produto.create({
        data: {
          id: product.id,
          nome: product.nome,
          codigo: product.codigo,
          precoInicial: product.precoInicial,
          precoFinal: product.precoFinal,
          estoque: product.estoque,
          lucrosSemana: product.lucrosSemana,
        },
      });
      totalProducts++;
    }
    console.log(`✅ Created 10 products for ${user.email}`);
  }

  console.log(`\n🎉 Seed completed!`);
  console.log(`   - Users: ${users.length}`);
  console.log(`   - Products: ${totalProducts}`);
  console.log(`   - Login credentials: user1@test.com / 33`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
