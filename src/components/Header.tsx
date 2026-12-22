import { useState } from 'react';
import { ZowskyLogo } from './ZowskyLogo';

interface HeaderProps {
  onOpenContact: (service?: string) => void;
}

export function Header({ onOpenContact }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCloseMenu = () => {
    setMobileMenuOpen(false);
  };

  const handleRequestQuote = () => {
    setMobileMenuOpen(false);
    onOpenContact('Desenvolvimento de Website');
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-[#27272A]/80 bg-[#09090B]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-6 lg:px-8">
        {/* Zona 1: Logo Zowsky */}
        <a
          href="#inicio"
          onClick={handleCloseMenu}
          className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70"
          aria-label="ZowSky — Ir para o início"
        >
          <ZowskyLogo size="sm" />
        </a>

        {/* Zona 2: Navegação Desktop */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A1A1AA]"
          aria-label="Navegação principal"
        >
          <a
            href="#inicio"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#FAFAFA] focus-visible:outline-none focus-visible:text-[#FAFAFA]"
          >
            Início
          </a>
          <a
            href="#servicos"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#FAFAFA] focus-visible:outline-none focus-visible:text-[#FAFAFA]"
          >
            Serviços
          </a>
          <a
            href="#diferenciais"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#FAFAFA] focus-visible:outline-none focus-visible:text-[#FAFAFA]"
          >
            Diferenciais
          </a>
          <a
            href="#processo"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#FAFAFA] focus-visible:outline-none focus-visible:text-[#FAFAFA]"
          >
            Processo
          </a>
        </nav>

        {/* Zona 3: Ação principal + Menu Mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleRequestQuote}
            className="btn-zowsky-primary hidden md:inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
          >
            Solicitar orçamento
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="menu-mobile"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#27272A] bg-[#121215] text-[#FAFAFA] transition-colors duration-150 hover:border-amber-500/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70"
          >
            {mobileMenuOpen ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M6 6L18 18" />
                <path d="M18 6L6 18" />
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M4 7H20" />
                <path d="M4 12H20" />
                <path d="M4 17H20" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div
          id="menu-mobile"
          className="md:hidden border-t border-[#27272A] bg-[#09090B]/95 backdrop-blur-xl px-5 pb-6 pt-4"
        >
          <nav className="flex flex-col gap-1" aria-label="Navegação mobile">
            <a
              href="#inicio"
              onClick={handleCloseMenu}
              className="rounded-lg px-3 py-3 text-[15px] font-medium text-[#FAFAFA] transition-colors hover:bg-[#18181B]"
            >
              Início
            </a>
            <a
              href="#servicos"
              onClick={handleCloseMenu}
              className="rounded-lg px-3 py-3 text-[15px] font-medium text-[#A1A1AA] transition-colors hover:bg-[#18181B] hover:text-[#FAFAFA]"
            >
              Serviços
            </a>
            <a
              href="#diferenciais"
              onClick={handleCloseMenu}
              className="rounded-lg px-3 py-3 text-[15px] font-medium text-[#A1A1AA] transition-colors hover:bg-[#18181B] hover:text-[#FAFAFA]"
            >
              Diferenciais
            </a>
            <a
              href="#processo"
              onClick={handleCloseMenu}
              className="rounded-lg px-3 py-3 text-[15px] font-medium text-[#A1A1AA] transition-colors hover:bg-[#18181B] hover:text-[#FAFAFA]"
            >
              Processo
            </a>
            <a
              href="#contato"
              onClick={handleCloseMenu}
              className="rounded-lg px-3 py-3 text-[15px] font-medium text-[#A1A1AA] transition-colors hover:bg-[#18181B] hover:text-[#FAFAFA]"
            >
              Contato
            </a>
          </nav>

          <button
            type="button"
            onClick={handleRequestQuote}
            className="btn-zowsky-primary mt-4 inline-flex w-full items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold cursor-pointer"
          >
            Solicitar orçamento
          </button>
        </div>
      )}
    </header>
  );
}
