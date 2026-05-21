'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';

interface Produto {
  id: string;
  nome: string;
  codigo: string;
  precoInicial: string;
  precoFinal: string;
  estoque: number;
}

export default function RelatoriosPage() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/produtos')
      .then((res) => res.json())
      .then((data) => {
        setProdutos(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const totalProdutos = produtos.length;
  const totalEstoque = produtos.reduce((acc, p) => acc + p.estoque, 0);
  const valorTotal = produtos.reduce((acc, p) => {
    const preco = parseFloat(p.precoFinal);
    return acc + (isNaN(preco) ? 0 : preco * p.estoque);
  }, 0);

  const produtosBaixoEstoque = produtos.filter((p) => p.estoque < 10).length;
  const valorMedio = totalProdutos > 0 ? valorTotal / totalProdutos : 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Relatórios</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-primary p-6 rounded-lg">
            <h3 className="text-gray-400 text-sm mb-2">Total de Produtos</h3>
            <p className="text-3xl font-bold">{loading ? '...' : totalProdutos}</p>
          </div>
          <div className="bg-primary p-6 rounded-lg">
            <h3 className="text-gray-400 text-sm mb-2">Estoque Total</h3>
            <p className="text-3xl font-bold">{loading ? '...' : totalEstoque}</p>
          </div>
          <div className="bg-primary p-6 rounded-lg">
            <h3 className="text-gray-400 text-sm mb-2">Valor em Estoque</h3>
            <p className="text-3xl font-bold">
              {loading
                ? '...'
                : valorTotal.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })}
            </p>
          </div>
          <div className="bg-primary p-6 rounded-lg">
            <h3 className="text-gray-400 text-sm mb-2">Baixo Estoque</h3>
            <p className="text-3xl font-bold text-danger">{loading ? '...' : produtosBaixoEstoque}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-primary rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Resumo de Valores</h2>
            {loading ? (
              <p className="text-gray-400">Carregando...</p>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Valor Médio por Produto</span>
                  <span className="font-semibold">
                    {valorMedio.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    })}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Maior Preço</span>
                  <span className="font-semibold">
                    {produtos.length > 0
                      ? parseFloat(
                          Math.max(
                            ...produtos.map((p) => parseFloat(p.precoFinal) || 0)
                          ).toString()
                        ).toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL',
                        })
                      : 'R$ 0,00'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Menor Preço</span>
                  <span className="font-semibold">
                    {produtos.length > 0
                      ? parseFloat(
                          Math.min(
                            ...produtos.map((p) => parseFloat(p.precoFinal) || Infinity)
                          ).toString()
                        ).toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL',
                        })
                      : 'R$ 0,00'}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="bg-primary rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Status do Estoque</h2>
            {loading ? (
              <p className="text-gray-400">Carregando...</p>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Produtos com Estoque</span>
                  <span className="font-semibold">
                    {produtos.filter((p) => p.estoque > 0).length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Produtos Sem Estoque</span>
                  <span className="font-semibold text-danger">
                    {produtos.filter((p) => p.estoque === 0).length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Estoque Baixo (&lt;10)</span>
                  <span className="font-semibold text-danger">{produtosBaixoEstoque}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-primary rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Todos os Produtos</h2>
          {loading ? (
            <p className="text-gray-400">Carregando...</p>
          ) : produtos.length === 0 ? (
            <p className="text-gray-400 text-center py-8">Nenhum produto cadastrado</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-secondary">
                    <th className="text-left py-3 text-gray-400">Nome</th>
                    <th className="text-left py-3 text-gray-400">Código</th>
                    <th className="text-left py-3 text-gray-400">Preço Final</th>
                    <th className="text-left py-3 text-gray-400">Estoque</th>
                    <th className="text-left py-3 text-gray-400">Valor Total</th>
                  </tr>
                </thead>
                <tbody>
                  {produtos.map((produto) => (
                    <tr key={produto.id} className="border-b border-secondary">
                      <td className="py-3">{produto.nome}</td>
                      <td className="py-3 text-gray-400">{produto.codigo}</td>
                      <td className="py-3">
                        {parseFloat(produto.precoFinal).toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL',
                        })}
                      </td>
                      <td className="py-3">{produto.estoque}</td>
                      <td className="py-3">
                        {(
                          parseFloat(produto.precoFinal) * produto.estoque
                        ).toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL',
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
