# Backend - Controle de Estoque

Backend do sistema de controle de estoque, construído com Next.js API Routes, Prisma ORM e PostgreSQL.

## Inicialização

```bash
# Instalar dependências
npm install

# Configurar banco de dados
docker-compose up -d

# Rodar migrations
npm run db:migrate

# Iniciar desenvolvimento
npm run dev
```

## API Endpoints

### Autenticação

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/auth/register` | Registro de usuário |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |

### Produtos

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/produtos` | Listar produtos |
| GET | `/api/produtos/:id` | Buscar produto por ID |
| POST | `/api/produtos` | Criar produto |
| PUT | `/api/produtos/:id` | Atualizar produto |
| DELETE | `/api/produtos/:id` | Excluir produto |

## Scripts

```bash
npm run dev          # Desenvolvimento
npm run build        # Build
npm run start        # Start produção
npm run db:migrate   # Migrations
npm run db:studio    # Prisma Studio
npm run db:generate  # Gerar Prisma Client
```

## Estrutura

```
backend/
├── prisma/
│   └── schema.prisma    # Schema do banco
├── src/
│   ├── app/
│   │   └── api/         # API routes
│   ├── lib/
│   │   ├── prisma.ts    # Prisma client
│   │   ├── auth.ts      # Auth config
│   │   └── calculos.ts  # Cálculos
│   └── schemas/
│       └── produto.ts   # Validações Zod
├── .env                 # Variáveis de ambiente
└── package.json
```
