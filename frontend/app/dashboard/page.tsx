'use client';

import { useState, useEffect } from 'react';
import Header from '../../src/components/Header';

interface Produto {
  id: string;
  nome: string;
  codigo: string;
  precoInicial: string;
  precoFinal: string;
  estoque: number;
}

export default function DashboardPage() {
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
    const preco = parseFloat(p.precoInicial);
    return acc + (isNaN(preco) ? 0 : preco * p.estoque);
  }, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-primary p-6 rounded-lg">
            <h3 className="text-gray-400 text-sm mb-2">Total de Produtos</h3>
            <p className="text-3xl font-bold">
              {loading ? '...' : totalProdutos}
            </p>
          </div>
          <div className="bg-primary p-6 rounded-lg">
            <h3 className="text-gray-400 text-sm mb-2">Estoque Total</h3>
            <p className="text-3xl font-bold">
              {loading ? '...' : totalEstoque}
            </p>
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
        </div>

        <div className="bg-primary rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">Produtos Recentes</h2>
          {loading ? (
            <p className="text-gray-400">Carregando...</p>
          ) : produtos.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-400 mb-4">Nenhum produto cadastrado</p>
              <a
                href="/produtos"
                className="inline-block px-6 py-2 bg-accent rounded hover:bg-blue-600"
              >
                Cadastrar Produto
              </a>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-secondary">
                    <th className="text-left py-3 text-gray-400">Nome</th>
                    <th className="text-left py-3 text-gray-400">Código</th>
                    <th className="text-left py-3 text-gray-400">Preço</th>
                    <th className="text-left py-3 text-gray-400">Estoque</th>
                  </tr>
                </thead>
                <tbody>
                  {produtos.slice(0, 5).map((produto) => (
                    <tr key={produto.id} className="border-b border-secondary">
                      <td className="py-3">{produto.nome}</td>
                      <td className="py-3 text-gray-400">{produto.codigo}</td>
                      <td className="py-3">
                        {parseFloat(produto.precoInicial).toLocaleString(
                          'pt-BR',
                          {
                            style: 'currency',
                            currency: 'BRL',
                          }
                        )}
                      </td>
                      <td className="py-3">{produto.estoque}</td>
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
