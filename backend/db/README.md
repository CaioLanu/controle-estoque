# Database

Este diretório contém todos os arquivos relacionados ao banco de dados, incluindo seeds, fixtures e utilitários.

## Estrutura

```
db/
├── index.ts           # Export entry point
├── seed.ts            # Seed completo (usuários + produtos)
├── seed-users.ts      # Seed apenas de usuários
├── fixtures.ts        # Fixtures para testes
└── README.md          # Este arquivo
```

## Scripts Disponíveis

```bash
# Seed completo (usuários + produtos)
npm run db:seed

# Apenas usuários
npm run db:seed:users

# Fixtures para desenvolvimento
npm run db:fixtures
```

## Usuários de Teste

| Email | Senha | Role | Descrição |
|-------|-------|------|-----------|
| admin@estoque.com | password123 | ADMIN | Usuário administrador |
| usuario@estoque.com | password123 | USER | Usuário padrão |
| teste@estoque.com | password123 | USER | Usuário de teste |
| gerente@estoque.com | password123 | USER | Gerente |
| estoquista@estoque.com | password123 | USER | Estoquista |

## Produtos de Exemplo

O seed cria **20 produtos** distribuídos em 4 categorias:

| Categoria | Quantidade | Exemplos |
|-----------|------------|----------|
| Eletrônicos | 5 | Notebook, Mouse, Teclado, Monitor, Webcam |
| Vestuário | 5 | Camisetas P/M/G, Calça, Tênis |
| Móveis | 5 | Cadeira, Mesa, Prateleira, Gaveteiro |
| Livros | 5 | JavaScript, TypeScript, React, Node.js, SQL |

Cada produto inclui:
- Nome e código únicos
- Preço inicial e final (calculado)
- Estoque aleatório (20-170 unidades)
- Histórico de lucros das últimas 8 semanas

## Fixtures (Testes)

Importe fixtures nos seus testes:

```typescript
import { fixtures } from './db';

// Criar usuário de teste
const user = await fixtures.createUser({
  email: 'test@example.com',
  role: 'USER',
});

// Criar produto
const product = await fixtures.createProduct({
  nome: 'Produto Teste',
  estoque: 100,
});

// Limpar dados
await fixtures.clearAll();
```

## Comandos Prisma Relacionados

```bash
# Gerar client Prisma
npm run db:generate

# Rodar migrations
npm run db:migrate

# Abrir Prisma Studio
npm run db:studio
```

## Notas

- **Senha padrão**: `password123` (hash bcrypt) para todos os usuários
- **O seed limpa** dados existentes antes de popular
- **Dados aleatórios**: produtos são gerados com valores aleatórios para simular cenários reais
- **Use fixtures** em testes para não depender do seed completo
