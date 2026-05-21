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

export default function ProdutosPage() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    nome: '',
    codigo: '',
    precoInicial: '',
    precoFinal: '',
    estoque: '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProdutos();
  }, []);

  const fetchProdutos = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/produtos');
      if (res.ok) {
        const data = await res.json();
        setProdutos(data);
      }
    } catch (err) {
      console.error('Erro ao buscar produtos:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (produto?: Produto) => {
    if (produto) {
      setEditingId(produto.id);
      setFormData({
        nome: produto.nome,
        codigo: produto.codigo,
        precoInicial: produto.precoInicial,
        precoFinal: produto.precoFinal,
        estoque: produto.estoque.toString(),
      });
    } else {
      setEditingId(null);
      setFormData({ nome: '', codigo: '', precoInicial: '', precoFinal: '', estoque: '' });
    }
    setError('');
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingId(null);
    setFormData({ nome: '', codigo: '', precoInicial: '', precoFinal: '', estoque: '' });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const payload = {
      nome: formData.nome,
      codigo: formData.codigo,
      precoInicial: parseFloat(formData.precoInicial),
      precoFinal: parseFloat(formData.precoFinal),
      estoque: parseInt(formData.estoque, 10),
    };

    if (isNaN(payload.precoInicial) || isNaN(payload.precoFinal) || isNaN(payload.estoque)) {
      setError('Preencha todos os campos corretamente');
      return;
    }

    try {
      const url = editingId
        ? `/api/produtos/${editingId}`
        : '/api/produtos';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        fetchProdutos();
        handleCloseModal();
      } else {
        const data = await res.json();
        setError(data.error || 'Erro ao salvar produto');
      }
    } catch {
      setError('Erro de conexão com servidor');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este produto?')) return;

    try {
      const res = await fetch(`/api/produtos/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        fetchProdutos();
      } else {
        alert('Erro ao excluir produto');
      }
    } catch {
      alert('Erro de conexão com servidor');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Produtos</h1>
          <button
            onClick={() => handleOpenModal()}
            className="px-6 py-2 bg-accent rounded hover:bg-blue-600 font-medium"
          >
            Novo Produto
          </button>
        </div>

        <div className="bg-primary rounded-lg p-6">
          {loading ? (
            <p className="text-gray-400 text-center py-8">Carregando...</p>
          ) : produtos.length === 0 ? (
            <p className="text-gray-400 text-center py-8">Nenhum produto cadastrado</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-secondary">
                    <th className="text-left py-3 text-gray-400">Nome</th>
                    <th className="text-left py-3 text-gray-400">Código</th>
                    <th className="text-left py-3 text-gray-400">Preço Inicial</th>
                    <th className="text-left py-3 text-gray-400">Preço Final</th>
                    <th className="text-left py-3 text-gray-400">Estoque</th>
                    <th className="text-left py-3 text-gray-400">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {produtos.map((produto) => (
                    <tr key={produto.id} className="border-b border-secondary">
                      <td className="py-3">{produto.nome}</td>
                      <td className="py-3 text-gray-400">{produto.codigo}</td>
                      <td className="py-3">
                        {parseFloat(produto.precoInicial).toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL',
                        })}
                      </td>
                      <td className="py-3">
                        {parseFloat(produto.precoFinal).toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL',
                        })}
                      </td>
                      <td className="py-3">{produto.estoque}</td>
                      <td className="py-3">
                        <button
                          onClick={() => handleOpenModal(produto)}
                          className="text-accent hover:underline mr-3"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDelete(produto.id)}
                          className="text-danger hover:underline"
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-primary rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">
              {editingId ? 'Editar Produto' : 'Novo Produto'}
            </h2>

            {error && (
              <div className="bg-danger/10 border border-danger text-danger p-3 rounded mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm mb-1">Nome</label>
                <input
                  type="text"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  className="w-full px-4 py-2 bg-secondary rounded border border-secondary focus:border-accent outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Código</label>
                <input
                  type="text"
                  value={formData.codigo}
                  onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
                  className="w-full px-4 py-2 bg-secondary rounded border border-secondary focus:border-accent outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Preço Inicial</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.precoInicial}
                  onChange={(e) => setFormData({ ...formData, precoInicial: e.target.value })}
                  className="w-full px-4 py-2 bg-secondary rounded border border-secondary focus:border-accent outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Preço Final</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.precoFinal}
                  onChange={(e) => setFormData({ ...formData, precoFinal: e.target.value })}
                  className="w-full px-4 py-2 bg-secondary rounded border border-secondary focus:border-accent outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Estoque</label>
                <input
                  type="number"
                  value={formData.estoque}
                  onChange={(e) => setFormData({ ...formData, estoque: e.target.value })}
                  className="w-full px-4 py-2 bg-secondary rounded border border-secondary focus:border-accent outline-none"
                  required
                />
              </div>

              <div className="flex gap-2 pt-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 py-2 bg-secondary rounded hover:bg-gray-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-accent rounded hover:bg-blue-600"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
