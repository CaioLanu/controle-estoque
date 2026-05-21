# Guia de Implementação Passo a Passo

## Pré-requisitos

```bash
# Instalar
- Node.js 20+ LTS
- Docker Desktop
- Git
- npm ou bun
```

---

## Passo 1: Setup Inicial (15 min)

```bash
# 1.1 Criar projeto Next.js
npx create-next-app@latest controle-estoque --typescript --tailwind --eslint

# 1.2 Entrar no diretório
cd controle-estoque

# 1.3 Instalar dependências principais
npm install prisma @prisma/client better-auth recharts zod
npm install -D @types/node typescript

# 1.4 Inicializar Prisma
npx prisma init

# 1.5 Criar docker-compose.yml
```

---

## Passo 2: Configurar Docker (5 min)

**docker-compose.yml:**
```yaml
version: '3.8'
services:
  postgres:
    image: postgres:16-alpine
    container_name: estoque-db
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: estoque
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

```bash
# Subir banco
docker-compose up -d

# Verificar
docker ps
```

---

## Passo 3: Configurar Prisma (10 min)

**prisma/schema.prisma:**
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(uuid())
  email     String   @unique
  name      String
  password  String
  role      Role     @default(USER)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

enum Role {
  USER
  ADMIN
}

model Produto {
  id           String   @id @default(uuid())
  nome         String
  codigo       String   @unique
  precoInicial Decimal  @db.Decimal(10, 2)
  precoFinal   Decimal  @db.Decimal(10, 2)
  estoque      Int
  lucrosSemana Json     @default("[]")
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
  
  @@index([codigo])
}
```

**.env:**
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/estoque?schema=public"
AUTH_SECRET="sua-chave-secreta-aqui"
```

```bash
# Gerar client
npx prisma generate

# Criar migration
npx prisma migrate dev --name init

# Abrir studio (opcional)
npx prisma studio
```

---

## Passo 4: Configurar Autenticação (20 min)

**src/lib/auth.ts:**
```typescript
import { betterAuth } from 'better-auth';

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 dias
  },
});
```

**src/app/api/auth/[...all]/route.ts:**
```typescript
import { auth } from '@/lib/auth';
import { toNextJsHandler } from 'better-auth/next';

export const { GET, POST } = toNextJsHandler(auth);
```

---

## Passo 5: Implementar CRUD (40 min)

**src/app/api/produtos/route.ts:**
```typescript
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { produtoSchema } from '@/schemas/produto';

export async function GET() {
  const produtos = await prisma.produto.findMany();
  return NextResponse.json(produtos);
}

export async function POST(request: Request) {
  const body = await request.json();
  const validated = produtoSchema.parse(body);
  
  const produto = await prisma.produto.create({
    data: validated,
  });
  
  return NextResponse.json(produto);
}
```

---

## Passo 6: Criar Dashboard (30 min)

**src/app/(dashboard)/page.tsx:**
```typescript
export default function Dashboard() {
  return (
    <div>
      <SummaryCards />
      <div className="grid grid-cols-2 gap-4">
        <StockChart />
        <ProfitChart />
      </div>
    </div>
  );
}
```

---

## Passo 7: Implementar Cálculos (15 min)

**src/lib/calculos.ts:**
```typescript
export function calcularMediana(valores: number[]): number {
  if (valores.length === 0) return 0;
  
  const ordenado = [...valores].sort((a, b) => a - b);
  const meio = Math.floor(ordenado.length / 2);
  
  if (ordenado.length % 2 === 0) {
    return (ordenado[meio - 1] + ordenado[meio]) / 2;
  }
  
  return ordenado[meio];
}

export function calcularLucro(precoInicial: number, precoFinal: number): number {
  return precoFinal - precoInicial;
}
```

---

## Próximos Passos

1. Implementar formulários (React Hook Form + Zod)
2. Implementar gráficos (Recharts)
3. Adicionar responsividade
4. Escrever testes
5. Fazer deploy

---

## Comandos Úteis

```bash
# Desenvolvimento
npm run dev              # Inicia Next.js
npx prisma studio        # GUI do banco

# Banco
npx prisma migrate dev   # Cria migration
npx prisma generate      # Gera client

# Testes
npm run test             # Roda testes
npm run test:e2e         # E2E
```

---

## Estrutura Final

```
controle-estoque/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   └── produtos/
│   │   ├── (dashboard)/
│   │   │   ├── page.tsx
│   │   │   └── produtos/
│   │   └── (auth)/
│   │       └── login/
│   ├── components/
│   │   ├── ui/
│   │   ├── forms/
│   │   └── charts/
│   └── lib/
│       ├── auth.ts
│       ├── prisma.ts
│       └── calculos.ts
├── docker-compose.yml
└── package.json
```
