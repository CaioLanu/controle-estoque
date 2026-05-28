import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-end mb-4">
          <Link
            href="/login"
            className="px-4 py-2 text-sm text-gray-400 hover:text-white"
          >
            Login
          </Link>
        </div>
        <div className="text-center py-12">
          <h1 className="text-4xl font-bold mb-4">Controle de Estoque</h1>
          <p className="text-lg text-gray-400 mb-8">
            Sistema de gestão de estoque com acompanhamento semanal de preços e mediana de lucro
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/produtos"
              className="px-6 py-3 bg-accent rounded hover:bg-blue-600 font-medium"
            >
              Gerenciar Produtos
            </Link>
            <Link
              href="/relatorios"
              className="px-6 py-3 bg-secondary rounded hover:bg-gray-600 font-medium"
            >
              Ver Relatórios
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-primary p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Gestão de Produtos</h3>
            <p className="text-gray-400">
              Cadastre e gerencie produtos com controle de preço e estoque
            </p>
          </div>
          <div className="bg-primary p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Mediana de Lucro</h3>
            <p className="text-gray-400">
              Cálculo automático da mediana de lucro semanal
            </p>
          </div>
          <div className="bg-primary p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Gráficos</h3>
            <p className="text-gray-400">
              Dashboards visuais para acompanhamento de métricas
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
