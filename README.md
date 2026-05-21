# Sistema de Controle de Estoque

Sistema de gestão de estoque com acompanhamento semanal de preços, cálculo de mediana de lucro e dashboards visuais.

## Estrutura do Projeto

O projeto está dividido em dois diretórios principais:

```
controle-estoque/
├── backend/           # API, autenticação, banco de dados
├── frontend/          # Interface do usuário
├── docker-compose.yml # Banco de dados (PostgreSQL + pgAdmin)
└── docs/              # Documentação
```

Veja [ESTRUTURA.md](ESTRUTURA.md) para detalhes completos.

## Funcionalidades

- [x] Autenticação de usuários (better-auth)
- [x] CRUD de produtos
- [x] Cálculo automático de mediana de lucro
- [x] Dashboard com gráficos
- [x] Landing page profissional
- [x] Responsivo (mobile, tablet, desktop)
- [ ] Relatórios exportáveis
- [ ] Histórico de preços

## Stack Tecnológico

| Camada | Tecnologia |
|--------|-----------|
| Frontend | Next.js 14 + TypeScript |
| Estilização | Tailwind CSS |
| Backend | Next.js API Routes |
| Banco | PostgreSQL 16 |
| ORM | Prisma |
| Auth | better-auth |
| Gráficos | Recharts |
| Container | Docker |

## Pré-requisitos

- **Bun** (recomendado) ou Node.js 20+
- Docker Desktop

## Instalação Rápida

### 1. Subir banco de dados

```bash
docker-compose up -d
```

### 2. Configurar Backend

```bash
cd backend
bun install
cp .env.example .env
bun run db:generate
bun run db:migrate
bun run dev
```

### 3. Configurar Frontend

```bash
cd frontend
bun install
bun run dev
```

Acesse **http://localhost:3000**

## Scripts

### Backend

```bash
cd backend
bun run dev          # Desenvolvimento
bun run build        # Build produção
bun run db:migrate   # Migrations
bun run db:studio    # Prisma Studio
```

### Frontend

```bash
cd frontend
bun run dev          # Desenvolvimento
bun run build        # Build produção
bun run start        # Start produção
```

## Páginas

| Página | Rota | Descrição |
|--------|------|-----------|
| Landing | `/` | Página inicial profissional |
| Login | `/login` | Autenticação |
| Registro | `/registro` | Criação de conta |
| Dashboard | `/dashboard` | Visão geral |
| Produtos | `/produtos` | Gerenciamento |
| Relatórios | `/relatorios` | Gráficos e métricas |

## Documentação

- [**Estrutura do Projeto**](ESTRUTURA.md) - Detalhes da organização
- [Plano do Projeto](docs/PROJECT_PLAN.md) - Planejamento completo
- [Guia de Implementação](docs/IMPLEMENTATION_GUIDE.md) - Passo a passo
- [Especificações](CLAUDE.md) - Requisitos e regras

## Acesso

- **Frontend:** http://localhost:3000
- **pgAdmin:** http://localhost:5050 (admin@estoque.com / admin)

## License

MIT
