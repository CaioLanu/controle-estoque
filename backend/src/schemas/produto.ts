import { z } from 'zod';

export const produtoSchema = z.object({
  nome: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres').max(100),
  codigo: z.string().min(3, 'Código deve ter pelo menos 3 caracteres').max(20),
  precoInicial: z.number().positive('Preço inicial deve ser positivo'),
  precoFinal: z.number().min(0, 'Preço final não pode ser negativo'),
  estoque: z.number().int().nonnegative('Estoque não pode ser negativo'),
});

export type ProdutoInput = z.infer<typeof produtoSchema>;
