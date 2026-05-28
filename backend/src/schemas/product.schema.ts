import { z } from 'zod';

/**
 * Product Schemas
 * Validation rules based on CLAUDE.md specifications:
 * - nome: string (min 3, max 100)
 * - codigo: string (alphanumeric, 3-20 chars)
 * - precoInicial: number (positive, 2 decimal places)
 * - precoFinal: number (>= precoInicial)
 * - estoque: number (integer, >= 0)
 */

// Base product schema for parsing
export const productSchema = z.object({
  id: z.string().uuid().optional(),
  nome: z
    .string()
    .min(3, 'Nome deve ter no mínimo 3 caracteres')
    .max(100, 'Nome deve ter no máximo 100 caracteres'),
  codigo: z
    .string()
    .regex(/^[a-zA-Z0-9]+$/, 'Código deve ser alfanumérico')
    .min(3, 'Código deve ter no mínimo 3 caracteres')
    .max(20, 'Código deve ter no máximo 20 caracteres'),
  precoInicial: z
    .number({
      invalid_type_error: 'Preço inicial deve ser um número',
    })
    .positive('Preço inicial deve ser positivo')
    .multipleOf(0.01, 'Preço deve ter no máximo 2 casas decimais'),
  precoFinal: z
    .number({
      invalid_type_error: 'Preço final deve ser um número',
    })
    .positive('Preço final deve ser positivo')
    .multipleOf(0.01, 'Preço deve ter no máximo 2 casas decimais'),
  estoque: z
    .number({
      invalid_type_error: 'Estoque deve ser um número inteiro',
    })
    .int('Estoque deve ser um número inteiro')
    .min(0, 'Estoque não pode ser negativo'),
});

// Schema for creating a product (without ID)
export const createProductSchema = productSchema.omit({ id: true }).refine(
  (data) => data.precoFinal >= data.precoInicial,
  {
    message: 'Preço final deve ser maior ou igual ao preço inicial',
    path: ['precoFinal'],
  }
);

// Schema for updating a product (all fields optional)
export const updateProductSchema = productSchema.partial();

// Schema for product query params (pagination, filters)
export const productQuerySchema = z.object({
  page: z
    .string()
    .optional()
    .transform((val) => (val ? Number(val) : 1))
    .pipe(z.number().int().positive().default(1)),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? Number(val) : 10))
    .pipe(z.number().int().min(1).max(100).default(10)),
  search: z.string().optional(),
  categoria: z.string().optional(),
});

// Schema for URL params (ID)
export const productIdSchema = z.object({
  id: z.string().uuid('ID inválido'),
});

// Type inference
export type Product = z.infer<typeof productSchema>;
export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type ProductQuery = z.infer<typeof productQuerySchema>;
export type ProductIdParams = z.infer<typeof productIdSchema>;
