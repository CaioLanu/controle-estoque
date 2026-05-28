import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { produtoSchema } from '@/schemas/produto';

export async function GET() {
  try {
    const produtos = await prisma.produto.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(produtos);
  } catch (error) {
    console.error('Erro ao buscar produtos:', error);
    return NextResponse.json({ error: 'Erro ao buscar produtos' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const validated = produtoSchema.parse(body);

    const produto = await prisma.produto.create({
      data: {
        ...validated,
        precoInicial: validated.precoInicial.toString(),
        precoFinal: validated.precoFinal.toString(),
        lucrosSemana: [],
      },
    });

    return NextResponse.json(produto);
  } catch (error) {
    if (error instanceof Error && 'name' in error && error.name === 'ZodError') {
      return NextResponse.json({ error: 'Dados inválidos', details: error }, { status: 400 });
    }
    console.error('Erro ao criar produto:', error);
    return NextResponse.json({ error: 'Erro ao criar produto' }, { status: 500 });
  }
}
