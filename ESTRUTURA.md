# Estrutura do Projeto - Controle de Estoque

O projeto é dividido em dois diretórios principais: `backend/` e `frontend/`.

## Visão Geral

```
controle-estoque/
├── backend/                  # Backend: API, database, auth
│   ├── prisma/               # Schema e migrations do banco
│   ├── src/
│   │   ├── app/              # Next.js API routes
│   │   │   └── api/          # Endpoints da API
│   │   ├── lib/              # Shared: Prisma, auth, utils, calculos
│   │   └── schemas/          # Validação Zod (compartilhado)
│   ├── tests/                # Testes
│   └── package.json
│
├── frontend/                 # Frontend: UI, componentes, páginas
│   ├── app/                  # Next.js App Router (páginas)
│   │   ├── (dashboard)/      # Dashboard (protegido)
│   │   ├── login/            # Login page
│   │   ├── produtos/         # Gestão de produtos
│   │   └── relatorios/       # Relatórios
│   ├── src/
│   │   ├── components/       # Componentes React
│   │   │   ├── ui/           # Botões, cards, inputs
│   │   │   ├── forms/        # Formulários
│   │   │   └── charts/       # Gráficos (Recharts)
│   │   └── charts/           # Gráficos
│   └── package.json
│
└── docker-compose.yml        # PostgreSQL container
```

## Backend (`backend/`)

Responsável por:
- API REST (`/api/*`)
- Banco de dados (PostgreSQL + Prisma)
- Autenticação (better-auth)
- Regras de negócio
- Validação com Zod

### Estrutura do Backend

```
backend/
├── prisma/
│   ├── schema.prisma         # Schema do banco
│   └── migrations/           # Migrations
├── src/
│   ├── app/
│   │   └── api/              # API routes (Next.js)
│   │       ├── auth/         # Autenticação
│   │       ├── produtos/     # CRUD produtos
│   │       ├── relatorios/   # Relatórios
│   │       └── health/       # Health check
│   ├── lib/
│   │   ├── prisma.ts         # Prisma client
│   │   ├── auth.ts           # Config better-auth
│   │   ├── calculos.ts       # Mediana, cálculos
│   │   └── utils.ts          # Utils gerais
│   └── schemas/
│       ├── auth.schema.ts    # Schema auth
│       └── product.schema.ts # Schema produtos
└── tests/
```

## Frontend (`frontend/`)

Responsável por:
- Interface do usuário
- Componentes React
- Gráficos (Recharts)
- Consumo da API

### Estrutura do Frontend

```
frontend/
├── app/                      # Next.js pages
│   ├── (dashboard)/          # Dashboard (protegido)
│   ├── login/                # Login page
│   ├── registro/             # Registro
│   ├── produtos/             # Produtos
│   └── relatorios/           # Relatórios
├── src/
│   ├── components/
│   │   ├── ui/               # Button, Card, Input
│   │   ├── forms/            # Formulários
│   │   └── charts/           # Gráficos
│   └── charts/               # Config de gráficos
└── package.json
```

## Separação de Responsabilidades

| Camada | Backend | Frontend |
|--------|---------|----------|
| **Onde** | `backend/` | `frontend/` |
| **Prisma** | Sim | Não |
| **API Routes** | Sim | Não |
| **Auth Config** | Sim | Não |
| **Componentes React** | Não | Sim |
| **UI/UX** | Não | Sim |
| **Schemas Zod** | Sim (shared) | Importa do backend |

## Scripts Comuns

### Backend
```bash
cd backend
bun run dev          # Iniciar dev server
bun run db:migrate   # Rodar migrations
bun run db:studio    # Prisma Studio
```

### Frontend
```bash
cd frontend
bun run dev          # Iniciar dev server (3000)
bun run build        # Build production
```

## Docker
```bash
# Subir PostgreSQL
docker-compose up -d

# Derrubar
docker-compose down
```

## Variáveis de Ambiente

### Backend (`.env`)
```bash
DATABASE_URL="postgresql://..."
AUTH_SECRET="..."
AUTH_TOKEN_EXPIRES_IN="1h"
```

### Frontend (`.env.local`)
```bash
NEXT_PUBLIC_API_URL="http://localhost:3001"
```
