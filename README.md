# Sistema de Controle de Estoque

Sistema de gestão de estoque com acompanhamento semanal de preços, cálculo de mediana de lucro e dashboards visuais.

## Funcionalidades

- [x] Autenticação de usuários (better-auth)
- [x] CRUD de produtos
- [x] Cálculo automático de mediana de lucro
- [x] Dashboard com gráficos
- [x] Responsivo (mobile, tablet, desktop)
- [ ] Relatórios exportáveis
- [ ] Histórico de preços

## Stack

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

- Node.js 20+
- Docker Desktop
- npm ou bun

## Instalação

```bash
# 1. Clonar repositório
git clone <repo>
cd controle-estoque

# 2. Instalar dependências
npm install

# 3. Configurar variáveis de ambiente
cp .env.example .env

# 4. Subir banco de dados
docker-compose up -d

# 5. Rodar migrations
npx prisma migrate dev

# 6. Iniciar desenvolvimento
npm run dev
```

Acesse `http://localhost:3000`

## Scripts

```bash
npm run dev          # Desenvolvimento
npm run build        # Build produção
npm run start        # Start produção
npm run db:migrate   # migrations
npm run db:studio    # Prisma Studio
```

## Estrutura

```
src/
├── app/              # Next.js App Router
├── components/       # Componentes React
├── lib/              # Utilitários
└── server/           # Server actions
```

## Documentação

- [Plano do Projeto](docs/PROJECT_PLAN.md)
- [Guia de Implementação](docs/IMPLEMENTATION_GUIDE.md)
- [Especificações](CLAUDE.md)

## License

MIT
