import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Controle de Estoque - API',
  description: 'Sistema de gestão de estoque com acompanhamento semanal de preços',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
