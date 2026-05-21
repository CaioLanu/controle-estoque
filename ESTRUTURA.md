# Estrutura do Projeto - Controle de Estoque

O projeto está dividido em dois diretórios principais: **backend** e **frontend**.

## Visão Geral

```
controle-estoque/
├── backend/              # API, banco de dados, autenticação
├── frontend/             # Interface do usuário
├── docker-compose.yml    # Banco de dados
└── docs/                 # Documentação
```

---

## Backend (`/backend`)

Responsável pela API REST, autenticação, banco de dados e regras de negócio.

### Estrutura

```
backend/
├── prisma/
│   └── schema.prisma       # Schema do banco de dados
├── src/
│   ├── app/
│   │   └── api/
│   │   ├── auth/           # Rotas de autenticação
│   │   │   └── [...all]/route.ts
│   │   └── produtos/       # CRUD de produtos
│   │       ├── route.ts
│   │       └── [id]/route.ts
│   ├── lib/
│   │   ├── prisma.ts       # Cliente Prisma
│   │   ├── auth.ts         # Configuração better-auth
│   │   └── calculos.ts     # Funções de cálculo
│   └── schemas/
│       └── produto.ts      # Validações Zod
├── .env                    # Variáveis de ambiente
├── .env.example            # Exemplo de env
└── package.json
```

### Scripts Disponíveis

```bash
cd backend
npm install              # Instalar dependências
npm run dev              # Iniciar desenvolvimento
npm run db:migrate       # Rodar migrations
npm run db:studio        # Prisma Studio
npm run db:generate      # Gerar Prisma Client
```

### Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/auth/register` | Registro |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/produtos` | Listar produtos |
| POST | `/api/produtos` | Criar produto |
| PUT | `/api/produtos/:id` | Atualizar produto |
| DELETE | `/api/produtos/:id` | Excluir produto |

---

## Frontend (`/frontend`)

Responsável pela interface do usuário, páginas e componentes visuais.

### Estrutura

```
frontend/
├── app/
│   ├── layout.tsx          # Layout root
│   ├── page.tsx            # Landing page
│   ├── globals.css         # Estilos globais
│   ├── login/
│   │   └── page.tsx        # Página de login
│   ├── registro/
│   │   └── page.tsx        # Página de registro
│   ├── dashboard/
│   │   └── page.tsx        # Dashboard
│   ├── produtos/
│   │   └── page.tsx        # Gestão de produtos
│   └── relatorios/
│       └── page.tsx        # Relatórios
├── src/
│   └── components/
│       ├── Navbar.tsx
│       ├── Sidebar.tsx
│       ├── ProductTable.tsx
│       ├── ProductForm.tsx
│       └── charts/
│           ├── StockChart.tsx
│           └── ProfitChart.tsx
└── package.json
```

### Scripts Disponíveis

```bash
cd frontend
npm install              # Instalar dependências
npm run dev              # Iniciar desenvolvimento (localhost:3000)
npm run build            # Build de produção
npm run start            # Start produção
```

### Páginas

| Página | Rota | Descrição |
|--------|------|-----------|
| Landing | `/` | Página inicial de acesso |
| Login | `/login` | Autenticação |
| Registro | `/registro` | Criação de conta |
| Dashboard | `/dashboard` | Visão geral |
| Produtos | `/produtos` | Gerenciamento |
| Relatórios | `/relatorios` | Gráficos e métricas |

---

## Docker

```yaml
# docker-compose.yml
services:
  postgres:     # PostgreSQL 16
  pgadmin:      # Interface web do banco
```

### Comandos

```bash
docker-compose up -d        # Iniciar containers
docker-compose down         # Parar containers
docker-compose ps           # Ver status
```

---

## Fluxo de Desenvolvimento

### 1. Inicializar Banco de Dados

```bash
# Raiz do projeto
docker-compose up -d
```

### 2. Configurar Backend

```bash
cd backend
npm install
cp .env.example .env
npm run db:generate
npm run db:migrate
npm run dev
```

### 3. Configurar Frontend

```bash
cd frontend
npm install
npm run dev
```

### 4. Acessar Aplicação

- **Frontend:** http://localhost:3000
- **pgAdmin:** http://localhost:5050

---

## Variáveis de Ambiente

### Backend (`.env`)

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/estoque?schema=public"
AUTH_SECRET="sua-chave-secreta"
NEXT_PUBLIC_APP_URL="http://localhost:3001"
```

### Frontend (`.env`)

```env
NEXT_PUBLIC_API_URL="http://localhost:3001/api"
```

---

## Resumo da Separação

| Responsabilidade | Backend | Frontend |
|-----------------|---------|----------|
| API REST | ✅ | ❌ |
| Banco de dados | ✅ | ❌ |
| Autenticação | ✅ | ❌ |
| Validações (Zod) | ✅ | ❌ |
| Interface UI | ❌ | ✅ |
| Componentes visuais | ❌ | ✅ |
| Landing page | ❌ | ✅ |
| Gráficos | ❌ | ✅ |
