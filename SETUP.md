# Guia de Inicialização

## Pré-requisitos

- Node.js 20+
- Docker Desktop (ou PostgreSQL 16+)
- npm

## Passos para Inicializar

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar Banco de Dados

**Opção A: Docker (Recomendado)**

```bash
# Iniciar containers (PostgreSQL + pgAdmin)
docker-compose up -d

# Verificar se estão rodando
docker ps
```

**Opção B: PostgreSQL Local**

Se já tem PostgreSQL instalado, crie o banco:

```sql
CREATE DATABASE estoque;
```

E atualize o `.env`:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/estoque?schema=public"
```

### 3. Rodar Migrations

```bash
# Gerar client Prisma
npm run db:generate

# Criar migrations
npm run db:migrate

# (Opcional) Abrir Prisma Studio
npm run db:studio
```

### 4. Iniciar Desenvolvimento

```bash
npm run dev
```

Acesse `http://localhost:3000`

---

## Estrutura Criada

```
controle-estoque/
├── prisma/
│   └── schema.prisma       # Schema do banco
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/       # Rotas de autenticação
│   │   │   └── produtos/   # CRUD de produtos
│   │   ├── dashboard/      # Dashboard
│   │   ├── produtos/       # Página de produtos
│   │   ├── relatorios/     # Relatórios e gráficos
│   │   ├── layout.tsx      # Layout base
│   │   └── page.tsx        # Home
│   ├── components/
│   │   ├── charts/         # Gráficos (StockChart, ProfitChart)
│   │   ├── Navbar.tsx      # Navegação
│   │   ├── Sidebar.tsx     # Sidebar responsiva
│   │   ├── ProductForm.tsx # Formulário de produtos
│   │   └── ProductTable.tsx # Tabela de produtos
│   ├── lib/
│   │   ├── auth.ts         # Config better-auth
│   │   ├── prisma.ts       # Prisma client
│   │   └── calculos.ts     # Cálculos (mediana, lucro)
│   └── schemas/
│       └── produto.ts      # Validações Zod
├── docker-compose.yml      # PostgreSQL + pgAdmin
├── .env                    # Variáveis de ambiente
├── .env.example            # Exemplo de env
└── package.json
```

---

## Scripts Disponíveis

```bash
npm run dev          # Inicia Next.js (localhost:3000)
npm run build        # Build de produção
npm run start        # Start produção
npm run lint         # ESLint
npm run db:migrate   # Roda migrations
npm run db:studio    # Prisma Studio (GUI)
npm run db:generate  # Gera Prisma Client
```

---

## Funcionalidades Implementadas

### Backend

- [x] Schema Prisma (User, Produto)
- [x] API REST de produtos (GET, POST, PUT, DELETE)
- [x] Autenticação com better-auth
- [x] Validações com Zod
- [x] Cálculo de mediana e lucro

### Frontend

- [x] Layout dark theme responsivo
- [x] Navbar e Sidebar
- [x] Página de produtos com tabela
- [x] Formulário de cadastro/edição
- [x] Dashboard com gráficos
- [x] Página de relatórios

### Docker

- [x] PostgreSQL 16-alpine
- [x] pgAdmin (localhost:5050)

---

## Próximos Passos (Sugeridos)

1. **Autenticação** - Implementar login/registro funcional
2. **Logs de sessão** - Implementar sistema de logs
3. **Mediana semanal** - Implementar histórico de lucros
4. **Testes** - Criar testes unitários e de integração
5. **Deploy** - Configurar ambiente de produção

---

## Acesso ao pgAdmin

- URL: `http://localhost:5050`
- Email: `admin@estoque.com`
- Senha: `admin`

Connection details:
- Host: `postgres` (dentro do Docker)
- Database: `estoque`
- User: `postgres`
- Password: `postgres`
