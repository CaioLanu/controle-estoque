import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-accent">EstoquePro</h1>
          <div className="flex gap-4">
            <Link href="/login" className="text-gray-300 hover:text-white">
              Login
            </Link>
            <Link
              href="/registro"
              className="px-4 py-2 bg-accent rounded hover:bg-blue-600"
            >
              Criar Conta
            </Link>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h2 className="text-5xl font-bold mb-6">
            Gestão de Estoque <span className="text-accent">Inteligente</span>
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Acompanhe preços, calcule lucros e gerencie seu estoque com facilidade
          </p>
          <Link
            href="/registro"
            className="inline-block px-8 py-4 bg-accent rounded-lg text-lg font-semibold hover:bg-blue-600"
          >
            Começar Grátis
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-primary p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Controle Total</h3>
            <p className="text-gray-400">
              Gerencie produtos, preços e estoque em um só lugar
            </p>
          </div>
          <div className="bg-primary p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Relatórios</h3>
            <p className="text-gray-400">
              Gráficos e métricas para tomar melhores decisões
            </p>
          </div>
          <div className="bg-primary p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Mediana de Lucro</h3>
            <p className="text-gray-400">
              Cálculo automático da mediana de lucros semanais
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
