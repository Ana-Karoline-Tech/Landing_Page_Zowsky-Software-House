import { useEffect, useRef, useState } from 'react';

export function NewServiceBadge() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Esconde o selo quando a faixa INPI, contato final, rodapé ou aviso de cookies estiver visível
  useEffect(() => {
    const selectors = [
      '#registro-inpi',
      '#contato',
      'footer',
      '[data-cookie-banner]',
      '#aviso-cookies',
      '.cookie-banner',
    ];

    const targets = Array.from(document.querySelectorAll(selectors.join(',')));
    if (targets.length === 0) {
      return;
    }

    const visibleTargets = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleTargets.add(entry.target);
          } else {
            visibleTargets.delete(entry.target);
          }
        }

        const shouldHide = visibleTargets.size > 0;
        setIsHidden(shouldHide);
        if (shouldHide) {
          setIsOpen(false);
        }
      },
      {
        threshold: 0.04,
      }
    );

    for (const target of targets) {
      observer.observe(target);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  // Fecha o cartão ao apertar Esc (devolvendo foco ao selo) ou clicar fora
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen]);

  const handleCloseButton = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleLearnMore = () => {
    setIsOpen(false);

    const target = document.getElementById('registro-inpi');
    if (!target) {
      return;
    }

    const header = document.querySelector('header');
    const headerOffset = header ? header.getBoundingClientRect().height + 12 : 76;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div
      ref={containerRef}
      className={`fixed bottom-[14px] left-[14px] sm:bottom-5 sm:left-5 z-40 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-opacity motion-reduce:duration-150 ${
        isHidden
          ? 'opacity-0 translate-y-4 pointer-events-none'
          : 'opacity-100 translate-y-0 pointer-events-auto'
      }`}
    >
      {/* Cartão expansível posicionado logo acima do selo, alinhado à esquerda */}
      <div
        id="novo-servico-dialog"
        role="dialog"
        aria-modal="false"
        aria-labelledby="novo-servico-titulo"
        aria-hidden={!isOpen}
        className={`absolute bottom-[calc(100%+12px)] left-0 w-[min(310px,calc(100vw-40px))] rounded-2xl border border-amber-500/35 bg-[#121215]/98 p-5 shadow-[0_20px_56px_rgba(0,0,0,0.75),0_0_28px_rgba(245,158,11,0.12)] backdrop-blur-md transition-[opacity,transform] duration-250 ease-out motion-reduce:transition-none ${
          isOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none invisible'
        }`}
      >
        <button
          type="button"
          onClick={handleCloseButton}
          aria-label="Fechar aviso de novo serviço"
          className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg text-lg leading-none text-[#A1A1AA] transition-colors hover:bg-[#18181B] hover:text-[#FAFAFA] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          ×
        </button>

        <h3
          id="novo-servico-titulo"
          className="pr-7 text-base font-semibold leading-snug tracking-tight text-[#FAFAFA]"
        >
          Registro de marcas e software
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
          Protocolamos e acompanhamos o seu pedido de registro no INPI.
        </p>

        <button
          type="button"
          onClick={handleLearnMore}
          className="btn-zowsky-primary mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121215]"
        >
          Saiba mais
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      {/* Selo fixo "Novo Serviço" */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="novo-servico-dialog"
        className="inline-flex items-center gap-2 sm:gap-2.5 rounded-[14px] border-2 border-amber-500 bg-[#121215]/95 px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-bold text-[#FAFAFA] shadow-[0_10px_30px_rgba(0,0,0,0.65),0_0_18px_rgba(245,158,11,0.2)] backdrop-blur-md transition-colors duration-150 hover:bg-[#18181B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
      >
        {/* Ponto circular pulsante (12px desktop, 10px celular, pulso de 2s) */}
        <span className="relative inline-flex h-[10px] w-[10px] sm:h-[12px] sm:w-[12px] shrink-0 items-center justify-center" aria-hidden="true">
          <span className="zowsky-badge-pulse-ring absolute inset-0 rounded-full bg-amber-400" />
          <span className="relative h-full w-full rounded-full bg-amber-500" />
        </span>
        <span className="whitespace-nowrap">Novo Serviço</span>
      </button>
    </div>
  );
}
