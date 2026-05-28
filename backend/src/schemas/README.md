# Schemas - Validação com Zod

Este diretório contém todos os schemas de validação do projeto.

## Estrutura

```
src/schemas/
├── index.ts           # Export entry point
├── product.schema.ts  # Schemas de produtos
├── auth.schema.ts     # Schemas de autenticação
└── README.md          # Este arquivo
```

## Como Usar

### 1. Importe o schema necessário

```typescript
import { createProductSchema, loginSchema } from '@/schemas';
```

### 2. Valide dados de entrada

```typescript
// Em uma rota API
export async function POST(request: Request) {
  const body = await request.json();
  
  try {
    const validatedData = createProductSchema.parse(body);
    // Use validatedData...
  } catch (error) {
    if (error instanceof z.ZodError) {
      return Response.json({ 
        error: 'Dados inválidos',
        details: error.errors 
      }, { status: 400 });
    }
  }
}
```

### 3. Inferir tipos TypeScript

```typescript
import { z } from 'zod';

const schema = z.object({
  name: z.string(),
  age: z.number(),
});

// Tipo inferido automaticamente
type User = z.infer<typeof schema>;
// { name: string; age: number; }
```

## Schemas Disponíveis

### Autenticação

| Schema | Uso |
|--------|-----|
| `loginSchema` | Login de usuário |
| `registerSchema` | Registro de novo usuário |
| `changePasswordSchema` | Troca de senha |
| `emailSchema` | Recuperação de senha |

### Produtos

| Schema | Uso |
|--------|-----|
| `createProductSchema` | Criação de produto |
| `updateProductSchema` | Atualização de produto |
| `productQuerySchema` | Filtros e paginação |
| `productIdSchema` | ID de produto |

## Regras de Validação

### Produto
- `nome`: 3-100 caracteres
- `codigo`: alfanumérico, 3-20 caracteres
- `precoInicial`: número positivo, 2 casas decimais
- `precoFinal`: >= precoInicial
- `estoque`: inteiro >= 0

### Usuário
- `email`: formato email válido
- `password`: mínimo 8 chars, maiúscula, minúscula, número e caractere especial
- `name`: 3-100 caracteres

## Erros Comuns

### ZodError
```typescript
try {
  schema.parse(data);
} catch (error) {
  if (error instanceof z.ZodError) {
    console.log(error.errors);
    // [
    //   {
    //     code: 'too_small',
    //     minimum: 3,
    //     path: ['name'],
    //     message: 'Nome deve ter no mínimo 3 caracteres'
    //   }
    // ]
  }
}
```

## Boas Práticas

✅ **Sempre valide na borda** (API routes)  
✅ **Use tipos inferidos** (`z.infer`)  
✅ **Mensagens de erro customizadas**  
✅ **Valide em camadas**  

❌ **Não ignore erros**  
❌ **Não use `z.any()`**  
❌ **Não valide manualmente o que o Zod faz**  

## Exemplo Completo

```typescript
import { z } from 'zod';
import { createProductSchema } from '@/schemas';

// Schema customizado
const customSchema = z.object({
  id: z.string().uuid(),
  data: createProductSchema,
});

// Validação segura
function validateProduct(data: unknown) {
  const result = createProductSchema.safeParse(data);
  
  if (!result.success) {
    return {
      success: false,
      errors: result.error.errors,
    } as const;
  }
  
  return {
    success: true,
    data: result.data,
  } as const;
}
```

## Links Úteis

- [Documentação Oficial](https://zod.dev/)
- [Zod Roadmap](./ZOD_ROADMAP.md)
