'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function RegistroPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      if (res.ok) {
        window.location.href = '/login';
      } else {
        const data = await res.json();
        setError(data.error || 'Erro no cadastro');
      }
    } catch {
      setError('Erro de conexão com servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-primary rounded-lg p-8">
          <div className="text-center mb-8">
            <Link href="/" className="text-2xl font-bold text-accent">
              EstoquePro
            </Link>
            <h1 className="text-2xl font-bold mt-4">Criar Conta</h1>
          </div>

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
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 bg-secondary rounded border border-secondary focus:border-accent outline-none"
                placeholder="Seu nome"
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 bg-secondary rounded border border-secondary focus:border-accent outline-none"
                placeholder="seu@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Senha</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 bg-secondary rounded border border-secondary focus:border-accent outline-none"
                placeholder="Mínimo 6 caracteres"
                required
                minLength={6}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-accent rounded hover:bg-blue-600 disabled:opacity-50"
            >
              {loading ? 'Cadastrando...' : 'Criar Conta'}
            </button>
          </form>

          <p className="text-center mt-6 text-gray-400">
            Já tem conta?{' '}
            <Link href="/login" className="text-accent hover:underline">
              Fazer login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
