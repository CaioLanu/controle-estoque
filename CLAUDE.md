# Sistema de Controle de Estoque - Especificação

## Visão Geral

Sistema de gestão de estoque com acompanhamento semanal de preços, cálculo de mediana de lucro e dashboards visuais.

---

## Stack Tecnológico

| Camada | Tecnologia | Versão |
|--------|-----------|--------|
| Frontend | Next.js | 14+ (App Router) |
| Backend | Node.js | 20+ LTS |
| Banco | PostgreSQL | 16 |
| ORM | Prisma | 5+ |
| Auth | better-auth | 1+ |
| Container | Docker | 24+ |
| Gráficos | Recharts | 2+ |

---

## Backend (@engine)

### Infraestrutura
- [ ] PostgreSQL 16 via Docker Compose (imagem: `postgres:16-alpine`)
- [ ] Prisma ORM com migrations automáticas
- [ ] better-auth com JWT + refresh token
- [ ] Variáveis de ambiente em `.env` (nunca commitar)

### Schema do Banco (Prisma)

```prisma
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  name      String
  password  String   // hash com argon2
  role      Role     @default(USER)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

enum Role {
  USER
  ADMIN
}

model Produto {
  id              String   @id @default(uuid())
  nome            String
  codigo          String   @unique
  precoInicial    Decimal  @db.Decimal(10, 2)
  precoFinal      Decimal  @db.Decimal(10, 2)
  estoque         Int
  lucrosSemana    Json     // [{ semana: "2026-W01", valor: 123.45 }, ...]
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}
```

### Regras de Negócio

| Regra | Descrição |
|-------|-----------|
| R1 | `precoFinal` ≥ `precoInicial` (validar antes de salvar) |
| R2 | `estoque` ≥ 0 (não permitir negativo) |
| R3 | `lucrosSemana` armazena histórico das últimas 8 semanas |
| R4 | Mediana calculada sobre últimas 4 semanas |
| R5 | Código do produto deve ser único (validação server-side) |

### Endpoints da API

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| POST | `/api/auth/register` | Criar usuário | Não |
| POST | `/api/auth/login` | Login | Não |
| POST | `/api/auth/logout` | Logout | Sim |
| GET | `/api/produtos` | Listar produtos | Sim |
| GET | `/api/produtos/:id` | Detalhe do produto | Sim |
| POST | `/api/produtos` | Cadastrar produto | Sim (Admin) |
| PUT | `/api/produtos/:id` | Alterar produto | Sim (Admin) |
| DELETE | `/api/produtos/:id` | Excluir produto | Sim (Admin) |
| GET | `/api/relatorios/estoque` | Relatório de estoque | Sim |
| GET | `/api/relatorios/lucros` | Histórico de lucros | Sim |

### Validações (Schema Zod)

```typescript
// Cadastro de produto
{
  nome: string (mín 3, máx 100)
  codigo: string (alphanumeric, 3-20 chars)
  precoInicial: number (positivo, 2 casas decimais)
  precoFinal: number (≥ precoInicial)
  estoque: number (inteiro, ≥ 0)
}
```

### Logs de Sessão (Eventos)

| Evento | Dados |
|--------|-------|
| `user.login` | userId, email, timestamp, ip |
| `user.logout` | userId, timestamp |
| `produto.create` | userId, produtoId, dados |
| `produto.update` | userId, produtoId, camposAlterados |
| `produto.delete` | userId, produtoId, nomeProduto |
| `relatorio.export` | userId, tipo, periodo |

---

## Frontend (@creative)

### Design System

**Cores (Dark Theme)**

| Token | Valor | Uso |
|-------|-------|-----|
| `bg-primary` | `#0f172a` | Fundo principal |
| `bg-secondary` | `#1e293b` | Cards, sidebar |
| `bg-tertiary` | `#334155` | Hover, inputs |
| `text-primary` | `#f8fafc` | Texto principal |
| `text-secondary` | `#94a3b8` | Texto secundário |
| `accent` | `#3b82f6` | Ações, links |
| `success` | `#22c55e` | Sucesso, lucro |
| `danger` | `#ef4444` | Erro, exclusão |

**Tipografia**
- Fonte: Inter (Google Fonts)
- Títulos: `font-semibold`
- Corpo: `font-normal`

**Breakpoints (Mobile-first)**
```css
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px  /* Desktop grande */
```

### Componentes Obrigatórios

| Componente | Descrição |
|------------|-----------|
| `Sidebar` | Navegação colapsável |
| `Navbar` | Header com user menu |
| `ProductCard` | Card de produto |
| `ProductTable` | Tabela com paginação |
| `ProductForm` | Formulário de cadastro/edição |
| `StockChart` | Gráfico de linha (estoque) |
| `ProfitChart` | Gráfico de barra (lucro semanal) |
| `SummaryCards` | KPIs no topo do dashboard |

### Gráficos (Recharts)

| Gráfico | Tipo | Dados |
|---------|------|-------|
| Estoque x Tempo | Linha | Últimas 8 semanas |
| Lucro x Semana | Barra | Últimas 4 semanas |
| Distribuição | Pizza | % por categoria (se houver) |

### Acessibilidade (WCAG 2.1 AA)

- [ ] Contraste mínimo 4.5:1 (texto normal)
- [ ] Contraste mínimo 3:1 (texto grande)
- [ ] Navegação por teclado (tabindex)
- [ ] Labels em inputs
- [ ] Aria-label em botões ícone
- [ ] Focus visible

---

## Testes

### Framework
- Unitários: **Vitest**
- Integração: **Supertest** + **vitest**
- E2E: **Playwright**

### Cobertura Mínima

| Tipo | Cobertura |
|------|-----------|
| Comportamental | Happy path + bordas + erros |
| Segurança | Auth, IDOR, SQLi, XSS |
| Performance | p95 < 200ms, sem N+1 |

### Scripts

```json
{
  "test": "vitest",
  "test:coverage": "vitest --coverage",
  "test:e2e": "playwright test"
}
```

---

## Performance

| Métrica | Budget |
|---------|--------|
| LCP | < 2.5s |
| INP | < 200ms |
| CLS | < 0.1 |
| Bundle inicial | < 200KB |
| p95 API | < 200ms |

---

## Critérios de Aceite (Definition of Done)

- [ ] Schema Prisma migrado no PostgreSQL
- [ ] CRUD de produtos completo (create, read, update, delete)
- [ ] Autenticação funcionando (registro, login, logout)
- [ ] Cálculo de mediana implementado
- [ ] Dashboard com gráficos renderizando
- [ ] Responsividade testada (mobile, tablet, desktop)
- [ ] Testes unitários passando
- [ ] Testes de integração passando
- [ ] Lighthouse > 90 em todos os quesitos
- [ ] Variáveis de ambiente configuradas
- [ ] Docker Compose funcional

---

## Variáveis de Ambiente (.env)

```bash
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/estoque?schema=public"

# Auth
AUTH_SECRET="sua-chave-secreta-gerada"
AUTH_TOKEN_EXPIRES_IN="1h"
AUTH_REFRESH_TOKEN_EXPIRES_IN="7d"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

---

## Scripts do Projeto

```bash
# Desenvolvimento
npm run dev          # Next.js + backend
npm run db:migrate   # Prisma migrate dev
npm run db:studio    # Prisma Studio

# Produção
npm run build        # Build Next.js
npm run start        # Start production

# Docker
docker-compose up -d # Sobe PostgreSQL
docker-compose down  # Derruba container
```

---

## Estrutura de Pastas

```
controle-estoque/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── (auth)/
│   │   ├── (dashboard)/
│   │   └── api/
│   ├── components/
│   │   ├── ui/
│   │   ├── forms/
│   │   └── charts/
│   ├── lib/
│   │   ├── auth.ts
│   │   ├── prisma.ts
│   │   └── utils.ts
│   └── server/
│       ├── actions/
│       └── routes/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── docker-compose.yml
├── .env.example
└── package.json
```

---

## Fluxo de Implementação

1. **@principal** → Criar issue no GitHub + plano de execução
2. **@engine** → 
   - Configurar Docker Compose (PostgreSQL)
   - Criar schema Prisma + migrations
   - Implementar autenticação (better-auth)
   - Implementar CRUD de produtos
   - Implementar cálculos (mediana)
   - Implementar logs de sessão
3. **@creative** →
   - Configurar layout base (dark theme)
   - Criar componentes UI
   - Implementar formulários
   - Implementar gráficos (Recharts)
   - Responsividade + acessibilidade
4. **Verificação** → Rodar testes + lint + build
5. **Closeout** → Validar critérios de aceite

---

## Observações

- **Nunca** commitar `.env` ou arquivos com segredos
- **Sempre** usar ESM imports
- **Sempre** validar input do usuário (Zod)
- **Sempre** usar parameterized queries (Prisma previne SQLi)
- Código em **inglês**, comentários em **português** (se necessário)
