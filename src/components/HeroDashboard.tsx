import { useState } from 'react';

export function HeroDashboard() {
  const [period, setPeriod] = useState<'7d' | '30d' | '90d'>('30d');

  return (
    <div className="relative w-full animate-fade-up-delay-1">
      {/* Brilho radial âmbar sutil atrás do painel */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.14),rgba(217,119,6,0.04)_48%,transparent_72%)] blur-2xl animate-ambient-glow"
        aria-hidden="true"
      />

      {/* Moldura principal do dashboard SaaS dark mode */}
      <div className="relative overflow-hidden rounded-2xl border border-[#27272A] bg-[#121215]/95 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
        {/* Barra superior do painel */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#27272A] bg-[#09090B]/60 px-5 py-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="h-2.5 w-2.5 rounded-full bg-[#27272A]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27272A]" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27272A]" aria-hidden="true" />
            <span className="ml-2 truncate text-xs font-medium text-[#A1A1AA]">
              Painel de Performance · ZowSky
            </span>
          </div>

          {/* Seletor interativo de período */}
          <div
            className="inline-flex items-center gap-0.5 rounded-lg bg-[#18181B] p-0.5"
            role="group"
            aria-label="Selecionar período do gráfico"
          >
            <button
              type="button"
              onClick={() => setPeriod('7d')}
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                period === '7d'
                  ? 'bg-[#27272A] text-[#FAFAFA]'
                  : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
              }`}
            >
              7 dias
            </button>
            <button
              type="button"
              onClick={() => setPeriod('30d')}
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                period === '30d'
                  ? 'bg-[#27272A] text-[#FAFAFA]'
                  : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
              }`}
            >
              30 dias
            </button>
            <button
              type="button"
              onClick={() => setPeriod('90d')}
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                period === '90d'
                  ? 'bg-[#27272A] text-[#FAFAFA]'
                  : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
              }`}
            >
              90 dias
            </button>
          </div>
        </div>

        {/* Métricas principais separadas por hairline */}
        <div className="grid grid-cols-3 divide-x divide-[#27272A] border-b border-[#27272A]">
          <div className="p-4 sm:p-5">
            <p className="text-[11px] font-medium text-[#A1A1AA]">Taxa de conversão</p>
            <p className="mt-1.5 text-lg sm:text-2xl font-semibold tracking-tight text-[#FAFAFA] tabular-nums">
              {period === '7d' && '5,8%'}
              {period === '30d' && '6,4%'}
              {period === '90d' && '7,1%'}
            </p>
            <p className="mt-1 text-[11px] font-medium text-amber-400 tabular-nums">
              {period === '7d' && '+1,2% vs. anterior'}
              {period === '30d' && '+2,4% vs. anterior'}
              {period === '90d' && '+3,6% vs. anterior'}
            </p>
          </div>

          <div className="p-4 sm:p-5">
            <p className="text-[11px] font-medium text-[#A1A1AA]">Automações n8n</p>
            <p className="mt-1.5 text-lg sm:text-2xl font-semibold tracking-tight text-[#FAFAFA] tabular-nums">
              {period === '7d' && '4.820'}
              {period === '30d' && '19.450'}
              {period === '90d' && '62.180'}
            </p>
            <p className="mt-1 text-[11px] font-medium text-[#A1A1AA] tabular-nums">
              {period === '7d' && '99,9% concluídas'}
              {period === '30d' && '99,94% concluídas'}
              {period === '90d' && '99,96% concluídas'}
            </p>
          </div>

          <div className="p-4 sm:p-5">
            <p className="text-[11px] font-medium text-[#A1A1AA]">Carregamento</p>
            <p className="mt-1.5 text-lg sm:text-2xl font-semibold tracking-tight text-[#FAFAFA] tabular-nums">
              {period === '7d' && '0,64s'}
              {period === '30d' && '0,72s'}
              {period === '90d' && '0,78s'}
            </p>
            <p className="mt-1 text-[11px] font-medium text-[#A1A1AA] tabular-nums">
              LCP em produção
            </p>
          </div>
        </div>

        {/* Área do gráfico em tons de âmbar e dourado */}
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <p className="text-xs font-medium text-[#FAFAFA]">Evolução de leads e execuções</p>
              <p className="text-[11px] text-[#A1A1AA] mt-0.5">
                {period === '7d' && 'Resumo consolidado da última semana'}
                {period === '30d' && 'Desempenho contínuo nos últimos 30 dias'}
                {period === '90d' && 'Tendência trimestral de conversão orgânica'}
              </p>
            </div>
            <span className="text-[11px] font-medium text-amber-400 whitespace-nowrap tabular-nums">
              {period === '7d' && '+28% volume'}
              {period === '30d' && '+41% volume'}
              {period === '90d' && '+67% volume'}
            </span>
          </div>

          {/* Gráfico combinado: curva SVG + barras HTML/Tailwind */}
          <div className="relative h-36 sm:h-40 w-full">
            {/* Linhas de grade horizontais discretas */}
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-between" aria-hidden="true">
              <div className="border-t border-[#27272A]/70" />
              <div className="border-t border-[#27272A]/60" />
              <div className="border-t border-[#27272A]/60" />
              <div className="border-t border-[#27272A]/80" />
            </div>

            {/* Barras de fundo em CSS puro */}
            <div className="relative z-10 flex h-full items-end justify-between gap-2 px-1 pt-4">
              <div className="animate-bar-rise h-[34%] flex-1 rounded-t-sm bg-amber-500/18 transition-all duration-300 hover:bg-amber-500/35" />
              <div className="animate-bar-rise h-[46%] flex-1 rounded-t-sm bg-amber-500/20 transition-all duration-300 hover:bg-amber-500/35" />
              <div className="animate-bar-rise h-[39%] flex-1 rounded-t-sm bg-amber-500/18 transition-all duration-300 hover:bg-amber-500/35" />
              <div className="animate-bar-rise h-[58%] flex-1 rounded-t-sm bg-amber-500/24 transition-all duration-300 hover:bg-amber-500/40" />
              <div className="animate-bar-rise h-[52%] flex-1 rounded-t-sm bg-amber-500/22 transition-all duration-300 hover:bg-amber-500/40" />
              <div className="animate-bar-rise h-[68%] flex-1 rounded-t-sm bg-amber-500/28 transition-all duration-300 hover:bg-amber-500/45" />
              <div className="animate-bar-rise h-[61%] flex-1 rounded-t-sm bg-amber-500/24 transition-all duration-300 hover:bg-amber-500/45" />
              <div className="animate-bar-rise h-[79%] flex-1 rounded-t-sm bg-amber-500/35 transition-all duration-300 hover:bg-amber-500/55" />
              <div className="animate-bar-rise h-[74%] flex-1 rounded-t-sm bg-amber-500/32 transition-all duration-300 hover:bg-amber-500/55" />
              <div className="animate-bar-rise h-[88%] flex-1 rounded-t-sm bg-gradient-to-t from-amber-600/40 to-amber-400/70 transition-all duration-300 hover:brightness-110" />
              <div className="animate-bar-rise h-[82%] flex-1 rounded-t-sm bg-amber-500/38 transition-all duration-300 hover:bg-amber-500/60" />
              <div className="animate-bar-rise h-[96%] flex-1 rounded-t-sm bg-gradient-to-t from-amber-600/55 to-amber-400/90 shadow-[0_0_20px_rgba(245,158,11,0.22)] transition-all duration-300 hover:brightness-110" />
            </div>

            {/* Linha de tendência SVG âmbar sobreposta */}
            <svg
              className="pointer-events-none absolute inset-0 z-20 h-full w-full"
              viewBox="0 0 400 140"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="zowskyChartStroke" x1="0" y1="0" x2="400" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#D97706" stopOpacity="0.5" />
                  <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#FBBF24" stopOpacity="1" />
                </linearGradient>
                <linearGradient id="zowskyChartFill" x1="200" y1="0" x2="200" y2="140" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                </linearGradient>
              </defs>

              {period === '7d' && (
                <>
                  <path
                    d="M0 102 C36 96, 68 78, 108 82 C148 86, 178 58, 224 62 C270 66, 304 38, 344 36 C368 35, 386 24, 400 18 L400 140 L0 140 Z"
                    fill="url(#zowskyChartFill)"
                  />
                  <path
                    d="M0 102 C36 96, 68 78, 108 82 C148 86, 178 58, 224 62 C270 66, 304 38, 344 36 C368 35, 386 24, 400 18"
                    stroke="url(#zowskyChartStroke)"
                    strokeWidth="2"
                  />
                </>
              )}

              {period === '30d' && (
                <>
                  <path
                    d="M0 108 C42 98, 72 90, 112 72 C152 54, 184 74, 228 48 C272 22, 312 40, 352 24 C372 16, 386 14, 400 10 L400 140 L0 140 Z"
                    fill="url(#zowskyChartFill)"
                  />
                  <path
                    d="M0 108 C42 98, 72 90, 112 72 C152 54, 184 74, 228 48 C272 22, 312 40, 352 24 C372 16, 386 14, 400 10"
                    stroke="url(#zowskyChartStroke)"
                    strokeWidth="2"
                  />
                </>
              )}

              {period === '90d' && (
                <>
                  <path
                    d="M0 118 C48 112, 82 94, 128 84 C174 74, 210 56, 256 46 C302 36, 342 22, 400 8 L400 140 L0 140 Z"
                    fill="url(#zowskyChartFill)"
                  />
                  <path
                    d="M0 118 C48 112, 82 94, 128 84 C174 74, 210 56, 256 46 C302 36, 342 22, 400 8"
                    stroke="url(#zowskyChartStroke)"
                    strokeWidth="2"
                  />
                </>
              )}
            </svg>
          </div>
        </div>

        {/* Diagrama de conexões de automação n8n em HTML/Tailwind */}
        <div className="border-t border-[#27272A] bg-[#09090B]/55 px-5 py-4 sm:px-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-medium text-[#A1A1AA]">
              Fluxo automatizado · n8n
            </span>
            <span className="text-[11px] text-amber-400/90 tabular-nums">
              Tempo médio: 140ms
            </span>
          </div>

          <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5 sm:gap-2.5">
            {/* Nó 1 */}
            <div className="flex items-center gap-2 rounded-lg border border-[#27272A] bg-[#121215] px-2.5 py-2 sm:px-3">
              <svg className="h-3.5 w-3.5 shrink-0 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
              </svg>
              <span className="truncate text-[11px] font-medium text-[#FAFAFA]">Webhook</span>
            </div>

            {/* Conector 1 */}
            <div className="flex items-center" aria-hidden="true">
              <div className="h-px w-4 sm:w-6 bg-gradient-to-r from-[#27272A] to-amber-500/80" />
              <div className="h-1.5 w-1.5 rotate-45 border-t border-r border-amber-500/90 -ml-1" />
            </div>

            {/* Nó 2 */}
            <div className="flex items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/[0.06] px-2.5 py-2 sm:px-3">
              <svg className="h-3.5 w-3.5 shrink-0 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
              </svg>
              <span className="truncate text-[11px] font-medium text-[#FAFAFA]">Regras</span>
            </div>

            {/* Conector 2 */}
            <div className="flex items-center" aria-hidden="true">
              <div className="h-px w-4 sm:w-6 bg-gradient-to-r from-amber-500/80 to-[#27272A]" />
              <div className="h-1.5 w-1.5 rotate-45 border-t border-r border-amber-500/70 -ml-1" />
            </div>

            {/* Nó 3 */}
            <div className="flex items-center gap-2 rounded-lg border border-[#27272A] bg-[#121215] px-2.5 py-2 sm:px-3">
              <svg className="h-3.5 w-3.5 shrink-0 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6L9 17l-5-5" />
              </svg>
              <span className="truncate text-[11px] font-medium text-[#FAFAFA]">CRM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
