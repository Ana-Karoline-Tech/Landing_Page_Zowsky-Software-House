import { useEffect, useRef, useState } from 'react';

export function InpiSpotlight() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const element = cardRef.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.12,
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const whatsappUrl =
    'https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20o%20registro%20de%20marca%20e%20software%20no%20INPI%20com%20a%20ZowSky.';

  return (
    <section
      id="registro-inpi"
      className="relative w-full overflow-hidden py-[56px] sm:py-[72px]"
      aria-labelledby="inpi-spotlight-titulo"
    >
      {/* Brilho radial suave de fundo para dialogar com a identidade ZowSky */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_50%_50%,rgba(245,158,11,0.09),transparent_72%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
        {/* Efeito suave de entrada ao rolar */}
        <div
          ref={cardRef}
          className={`transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {/* Cartão grande com cantos assimétricos e borda animada de 3px (4s/volta) */}
          <div className="zowsky-spotlight-border rounded-tl-[36px] rounded-br-[36px] rounded-tr-[6px] rounded-bl-[6px] p-[3px] shadow-[0_0_44px_rgba(245,158,11,0.16),0_24px_64px_rgba(0,0,0,0.6)]">
            <div className="rounded-tl-[33px] rounded-br-[33px] rounded-tr-[3px] rounded-bl-[3px] bg-[#121215] px-7 py-9 sm:px-10 sm:py-10 min-[961px]:px-[48px] min-[961px]:py-[44px]">
              <div className="flex flex-col items-start gap-7 min-[961px]:flex-row min-[961px]:items-center min-[961px]:gap-9">
                {/* Bloco 1: Ícone quadrado de 84px com escudo e confirmação */}
                <div className="flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-2xl border border-amber-500/35 bg-gradient-to-br from-amber-500/18 to-amber-600/5 text-amber-400 shadow-[inset_0_1px_0_rgba(251,191,36,0.25),0_0_24px_rgba(245,158,11,0.14)]">
                  <svg
                    className="h-10 w-10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2.5l7.5 3.1v6.2c0 4.8-3.2 8.7-7.5 10.1-4.3-1.4-7.5-5.3-7.5-10.1V5.6L12 2.5z" />
                    <path d="M8.8 12.3l2.2 2.2 4.5-4.6" />
                  </svg>
                </div>

                {/* Bloco 2: Etiqueta, título e descrição */}
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded border border-amber-500/55 bg-amber-500/[0.06] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.09em] text-amber-400">
                    Novo serviço
                  </span>

                  <h2
                    id="inpi-spotlight-titulo"
                    className="headline-balance mt-3 text-[clamp(1.625rem,3vw,2.375rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#FAFAFA]"
                  >
                    Proteja a sua marca e o seu software
                  </h2>

                  <p className="mt-3 max-w-2xl text-[15px] sm:text-[16px] leading-[1.6] text-[#A1A1AA]">
                    Protocolamos e acompanhamos o seu pedido de registro de marca e de programa de computador no INPI. O registro é concedido pelo INPI e as taxas do órgão são pagas à parte.
                  </p>
                </div>

                {/* Bloco 3: Botão grande para WhatsApp */}
                <div className="w-full shrink-0 sm:w-auto min-[961px]:w-auto">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-zowsky-primary inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl px-7 py-4 text-sm sm:text-[15px] font-bold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121215]"
                  >
                    Quero saber mais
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
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
