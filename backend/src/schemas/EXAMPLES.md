# Exemplos Práticos - Zod em Ação

## 1. Validação em Rota de Criação de Produto

```typescript
// src/app/api/produtos/route.ts
import { z } from 'zod';
import { createProductSchema } from '@/schemas';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Valida os dados de entrada
    const validatedData = createProductSchema.parse(body);
    
    // Cria o produto no banco
    const product = await prisma.produto.create({
      data: validatedData,
    });
    
    return Response.json(product, { status: 201 });
    
  } catch (error) {
    // Trata erros de validação
    if (error instanceof z.ZodError) {
      return Response.json(
        { 
          error: 'Dados inválidos',
          details: error.errors.map(e => ({
            field: e.path.join('.'),
            message: e.message,
          })),
        },
        { status: 400 }
      );
    }
    
    // Trata outros erros
    console.error('Erro ao criar produto:', error);
    return Response.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
```

## 2. Validação em Rota de Login

```typescript
// src/app/api/auth/login/route.ts
import { z } from 'zod';
import { loginSchema } from '@/schemas';
import { compare } from 'bcryptjs';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Valida email e senha
    const { email, password } = loginSchema.parse(body);
    
    // Busca usuário
    const user = await prisma.user.findUnique({
      where: { email },
    });
    
    if (!user) {
      return Response.json(
        { error: 'Credenciais inválidas' },
        { status: 401 }
      );
    }
    
    // Verifica senha
    const validPassword = await compare(password, user.password);
    
    if (!validPassword) {
      return Response.json(
        { error: 'Credenciais inválidas' },
        { status: 401 }
      );
    }
    
    // Gera token...
    
    return Response.json({ 
      user: { id: user.id, email: user.email },
      token: '...' 
    });
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      return Response.json(
        { 
          error: 'Dados inválidos',
          details: error.errors 
        },
        { status: 400 }
      );
    }
    
    return Response.json(
      { error: 'Erro interno' },
      { status: 500 }
    );
  }
}
```

## 3. Validação de Query Params (Paginação)

```typescript
// src/app/api/produtos/route.ts
import { z } from 'zod';
import { productQuerySchema } from '@/schemas';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  
  try {
    // Valida query params
    const { page, limit, search, categoria } = productQuerySchema.parse({
      page: searchParams.get('page') || '1',
      limit: searchParams.get('limit') || '10',
      search: searchParams.get('search'),
      categoria: searchParams.get('categoria'),
    });
    
    // Busca produtos com paginação
    const products = await prisma.produto.findMany({
      skip: (page - 1) * limit,
      take: limit,
      where: {
        ...(search && {
          nome: { contains: search, mode: 'insensitive' },
        }),
      },
    });
    
    return Response.json({ products, page, limit });
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      return Response.json(
        { error: 'Parâmetros inválidos', details: error.errors },
        { status: 400 }
      );
    }
    throw error;
  }
}
```

## 4. Validação de URL Params (ID)

```typescript
// src/app/api/produtos/[id]/route.ts
import { z } from 'zodod';
import { productIdSchema } from '@/schemas';

type Props = {
  params: Promise<{ id: string }>;
};

export async function GET(request: Request, { params }: Props) {
  const { id } = await params;
  
  try {
    // Valida ID
    const { id: validatedId } = productIdSchema.parse({ id });
    
    const product = await prisma.produto.findUnique({
      where: { id: validatedId },
    });
    
    if (!product) {
      return Response.json(
        { error: 'Produto não encontrado' },
        { status: 404 }
      );
    }
    
    return Response.json(product);
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      return Response.json(
        { error: 'ID inválido', details: error.errors },
        { status: 400 }
      );
    }
    throw error;
  }
}
```

## 5. Validação com Safe Parse (Retorno Opcional)

```typescript
import { z } from 'zod';
import { createProductSchema } from '@/schemas';

export async function POST(request: Request) {
  const body = await request.json();
  
  // safeParse não lança erro, retorna um Result
  const result = createProductSchema.safeParse(body);
  
  if (!result.success) {
    // Dados inválidos
    return Response.json(
      { error: 'Dados inválidos', details: result.error.errors },
      { status: 400 }
    );
  }
  
  // Dados válidos, tipo inferido
  const validatedData = result.data;
  
  // Restante da lógica...
}
```

## 6. Validação de Múltiplos Campos (Refine)

```typescript
import { z } from 'zod';

const productSchema = z.object({
  precoInicial: z.number(),
  precoFinal: z.number(),
  estoque: z.number(),
}).refine(
  (data) => data.precoFinal >= data.precoInicial,
  {
    message: 'Preço final deve ser >= preço inicial',
    path: ['precoFinal'],
  }
).refine(
  (data) => data.estoque >= 0,
  {
    message: 'Estoque não pode ser negativo',
    path: ['estoque'],
  }
);
```

## 7. Transformação de Dados

```typescript
import { z } from 'zod';

// Transforma string em número
const paginationSchema = z.object({
  page: z.string()
    .transform((val) => parseInt(val, 10))
    .pipe(z.number().positive()),
  limit: z.string()
    .transform((val) => parseInt(val, 10))
    .pipe(z.number().positive().max(100)),
});

// Uso
const data = paginationSchema.parse({ page: '1', limit: '10' });
// { page: 1, limit: 10 }
```

## 8. Validação de Array de Produtos

```typescript
import { z } from 'zod';

const productArraySchema = z.array(productSchema);

// Valida array de produtos
const products = productArraySchema.parse([
  { nome: 'Produto 1', /* ... */ },
  { nome: 'Produto 2', /* ... */ },
]);
```

## 9. Middleware de Validação

```typescript
// src/middleware/validate.ts
import { z } from 'zod';
import { NextResponse } from 'next/server';

export function validate<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { data: T } | { error: string; details: z.ZodIssue[] } {
  const result = schema.safeParse(data);
  
  if (!result.success) {
    return {
      error: 'Validação falhou',
      details: result.error.errors,
    };
  }
  
  return { data: result.data };
}

// Uso em rota
export async function POST(request: Request) {
  const body = await request.json();
  const validation = validate(createProductSchema, body);
  
  if ('error' in validation) {
    return NextResponse.json(validation, { status: 400 });
  }
  
  // Sucesso...
}
```

## 10. Validação de Upload de Arquivo

```typescript
import { z } from 'zod';

const fileUploadSchema = z.object({
  filename: z.string().min(1),
  mimetype: z.string().refine(
    (type) => ['image/jpeg', 'image/png', 'application/pdf'].includes(type),
    'Tipo de arquivo não permitido'
  ),
  size: z.number()
    .max(5 * 1024 * 1024, 'Arquivo muito grande (max 5MB)'),
});
```

---

## Dica Rápida: Atalho de Validação

```typescript
// ❌ Ruim
try {
  schema.parse(data);
} catch (e) {
  // tratado
}

// ✅ Bom
const result = schema.safeParse(data);
if (!result.success) {
  // tratado com tipos corretos
}
```
