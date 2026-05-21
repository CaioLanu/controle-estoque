'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface HeaderProps {
  title?: string;
}

export default function Header({ title = 'EstoquePro' }: HeaderProps) {
  const pathname = usePathname();

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/produtos', label: 'Produtos' },
    { href: '/relatorios', label: 'Relatórios' },
  ];

  return (
    <header className="bg-primary border-b border-secondary">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-accent">
            {title}
          </Link>
          <nav className="flex items-center gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  pathname === link.href
                    ? 'text-accent'
                    : 'text-gray-400 hover:text-white'
                }
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => (window.location.href = '/')}
              className="text-gray-400 hover:text-white"
            >
              Sair
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
