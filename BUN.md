# Guia Rápido - Comandos Bun

Este projeto utiliza **Bun** como gerenciador de pacotes e runtime.

## Instalação

```bash
# Instalar dependências
bun install

# Instalar um pacote específico
bun add pacote

# Instalar como dev dependency
bun add -dev pacote
```

## Scripts Disponíveis

### Backend

```bash
cd backend

# Desenvolvimento
bun run dev

# Build
bun run build

# Database
bun run db:generate   # Gerar Prisma Client
bun run db:migrate    # Rodar migrations
bun run db:studio     # Prisma Studio

# Testes
bun run test
bun run test:e2e
```

### Frontend

```bash
cd frontend

# Desenvolvimento
bun run dev

# Build
bun run build

# Start produção
bun run start
```

## Vantagens do Bun

| Comando | npm | Bun |
|---------|-----|-----|
| Instalar | `npm install` | `bun install` |
| Adicionar pacote | `npm install pkg` | `bun add pkg` |
| Remover | `npm uninstall pkg` | `bun remove pkg` |
| Atualizar | `npm update` | `bun update` |
| Executar script | `npm run dev` | `bun run dev` |
| Versão | `npm --version` | `bun --version` |

## Arquivos do Bun

- `bun.lockb` - Lockfile binário (não editar manualmente)
- `bunfig.toml` - Configuração do Bun

## Comandos Úteis

```bash
# Ver pacotes instalados
bun pm ls

# Remover cache
bun rm -rf node_modules bun.lockb
bun install

# Ver versão
bun --version

# Iniciar servidor de desenvolvimento
bun run dev

# Executar arquivo TypeScript diretamente
bun run arquivo.ts
```

## Por que Bun?

- **100x mais rápido** que npm/yarn
- **Nativo** - sem necessidade de Node.js
- **Compatível** - funciona com packages do npm
- **Tudo em um** - package manager, bundler, test runner
