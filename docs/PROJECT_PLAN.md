# Plano de Execução - Sistema de Controle de Estoque

## Resumo Executivo

Sistema web de gestão de estoque com:
- Cadastro de produtos (preço inicial, final, estoque)
- Cálculo automático de mediana de lucro semanal
- Dashboard com gráficos (Recharts)
- Autenticação segura (better-auth)
- Banco PostgreSQL + Prisma ORM

---

## Fase 1: Setup e Infraestrutura

### 1.1 Configuração do Ambiente
- [ ] Inicializar projeto Next.js 14+ com TypeScript
- [ ] Configurar ESLint + Prettier + Biome
- [ ] Criar estrutura de pastas
- [ ] Configurar Docker Compose (PostgreSQL 16)
- [ ] Configurar variáveis de ambiente (.env.example)

### 1.2 Banco de Dados
- [ ] Configurar Prisma schema
- [ ] Criar migrations iniciais (User, Produto)
- [ ] Seed inicial (dados de teste)
- [ ] Scripts de banco (reset, migrate, studio)

**Responsável:** @engine  
**Skills:** database-design, devops-patterns

---

## Fase 2: Backend

### 2.1 Autenticação
- [ ] Configurar better-auth com JWT
- [ ] Implementar registro de usuário
- [ ] Implementar login/logout
- [ ] Implementar refresh token
- [ ] Middleware de proteção de rotas

### 2.2 CRUD de Produtos
- [ ] GET /api/produtos (listar com paginação)
- [ ] GET /api/produtos/:id (buscar por ID)
- [ ] POST /api/produtos (criar com validação)
- [ ] PUT /api/produtos/:id (atualizar)
- [ ] DELETE /api/produtos/:id (excluir soft-delete)

### 2.3 Regras de Negócio
- [ ] Validação: precoFinal >= precoInicial
- [ ] Validação: estoque >= 0
- [ ] Cálculo: mediana móvel (4 semanas)
- [ ] Histórico: lucrosSemana (8 semanas)

### 2.4 Logs de Sessão
- [ ] Implementar logger (eventos)
- [ ] Log: login, logout, CRUD produto, export
- [ ] Armazenar em arquivo ou banco

**Responsável:** @engine  
**Skills:** database-design, security-audit

---

## Fase 3: Frontend

### 3.1 Layout Base
- [ ] Criar layout dark theme
- [ ] Implementar Sidebar (colapsável)
- [ ] Implementar Navbar (user menu)
- [ ] Configurar provedores (theme, auth)

### 3.2 Páginas
- [ ] Login / Registro
- [ ] Dashboard (visão geral)
- [ ] Produtos (lista + tabela)
- [ ] Produto (detalhe + edição)
- [ ] Relatórios (gráficos)

### 3.3 Componentes
- [ ] ProductCard (resumo)
- [ ] ProductTable (lista com ações)
- [ ] ProductForm (cadastro/edição)
- [ ] SummaryCards (KPIs)
- [ ] StockChart (linha - estoque)
- [ ] ProfitChart (barra - lucros)

### 3.4 Responsividade
- [ ] Mobile (sm: 640px)
- [ ] Tablet (md: 768px)
- [ ] Desktop (lg: 1024px)
- [ ] Acessibilidade WCAG 2.1 AA

**Responsável:** @creative  
**Skills:** ux-specification, brand-identity

---

## Fase 4: Testes

### 4.1 Unitários
- [ ] Testar cálculos (mediana)
- [ ] Testar validações (Zod)
- [ ] Testar utils

### 4.2 Integração
- [ ] Testar endpoints API
- [ ] Testar autenticação
- [ ] Testar autorização (IDOR)

### 4.3 E2E
- [ ] Fluxo: login → CRUD produto → logout
- [ ] Fluxo: relatório → exportação

**Responsável:** @engine  
**Skills:** testing-contract, testing-patterns

---

## Fase 5: Segurança (OWASP)

### Ameaças a Mitigar
- [ ] **SQL Injection**: Prisma (parameterized)
- [ ] **XSS**: Sanitização de output
- [ ] **IDOR**: Validação de ownership
- [ ] **Auth**: JWT com expiração
- [ ] **Rate Limiting**: Por IP e usuário
- [ ] **Headers**: CSP, HSTS, etc.

**Responsável:** @engine  
**Skills:** security-audit

---

## Fase 6: Performance

### Otimizações
- [ ] Paginação de listas (> 50 itens)
- [ ] Cache de consultas frequentes
- [ ] Lazy loading de gráficos
- [ ] Otimizar bundle (tree-shaking)

### Budgets
- [ ] LCP < 2.5s
- [ ] p95 API < 200ms
- [ ] Bundle < 200KB

**Responsável:** @engine  
**Skills:** performance-analysis

---

## Marcos (Milestones)

| Marco | Descrição | Data Alvo |
|-------|-----------|-----------|
| M1 | Setup + DB funcional | Semana 1 |
| M2 | Auth + CRUD completo | Semana 2 |
| M3 | Frontend dashboard | Semana 3 |
| M4 | Gráficos + relatórios | Semana 4 |
| M5 | Testes + polimento | Semana 5 |

---

## Riscos e Mitigações

| Risco | Impacto | Mitigação |
|-------|---------|-----------|
| Mudança de escopo | Alto | Validar com usuário antes |
| Complexidade dos cálculos | Médio | Prototipar cedo |
| Performance com muitos produtos | Médio | Paginação + índices no banco |

---

## Critérios de Aceite

- [ ] Todos os testes passando (lint, typecheck, build, test)
- [ ] Lighthouse > 90
- [ ] Auth funcionando (login, logout, proteção)
- [ ] CRUD completo (create, read, update, delete)
- [ ] Cálculo de mediana correto
- [ ] Gráficos renderizando dados reais
- [ ] Responsivo (mobile, tablet, desktop)
- [ ] Docker Compose funcional

---

## Próximos Passos Imediatos

1. Criar repositório GitHub
2. Criar issue inicial no GitHub
3. Configurar projeto base (Next.js + Prisma)
4. Subir PostgreSQL via Docker
5. Implementar autenticação
