/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ContactModal } from './components/ContactModal';
import { Header } from './components/Header';
import { HeroDashboard } from './components/HeroDashboard';
import { InpiSpotlight } from './components/InpiSpotlight';
import { NewServiceBadge } from './components/NewServiceBadge';
import { ZowskyLogo } from './components/ZowskyLogo';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Desenvolvimento de Website');
  const [emailCopied, setEmailCopied] = useState(false);

  const openContact = (service?: string) => {
    setSelectedService(service || 'Desenvolvimento de Website');
    setContactOpen(true);
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText('contato@zowsky.com.br').catch(() => {});
    }
    setEmailCopied(true);
    window.setTimeout(() => {
      setEmailCopied(false);
    }, 2200);
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA] selection:bg-amber-500/30 selection:text-[#FAFAFA]">
      {/* =================================================================
          HEADER FIXO — Glassmorphism sutil com navegação minimalista
      ================================================================= */}
      <Header onOpenContact={openContact} />

      <main>
        {/* =================================================================
            HERO — Proposta de valor e ilustração SaaS em HTML/Tailwind
        ================================================================= */}
        <section
          id="inicio"
          className="relative overflow-hidden border-b border-[#27272A]/70 pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
        >
          {/* Grade arquitetural sutil */}
          <div className="zowsky-grid-bg pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />
          {/* Brilho radial superior direito */}
          <div
            className="pointer-events-none absolute -top-28 right-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.12)_0%,transparent_68%)] blur-3xl"
            aria-hidden="true"
          />
          {/* Gradiente de suavização inferior */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#09090B] to-transparent"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Coluna esquerda: Headline e CTAs */}
              <div className="lg:col-span-6 animate-fade-up">
                <p className="text-xs font-medium tracking-[0.02em] text-[#A1A1AA]">
                  Software house <span aria-hidden="true" className="mx-1.5 text-amber-500">·</span> Desenvolvimento sob medida
                </p>

                <h1 className="headline-balance mt-5 text-[clamp(2.35rem,4.5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#FAFAFA]">
                  Engenharia digital projetada para{' '}
                  <span className="italic font-semibold text-amber-400">
                    velocidade
                  </span>{' '}
                  e escala.
                </h1>

                <p className="mt-6 max-w-xl text-[16px] sm:text-[17px] leading-[1.65] text-[#A1A1AA]">
                  A ZowSky cria soluções digitais sob medida para empresas que exigem precisão técnica: websites de alta performance, landing pages orientadas a conversão, automações inteligentes com n8n e registro de marca e software no INPI.
                </p>

                {/* Botões principais */}
                <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => openContact('Desenvolvimento de Website')}
                    className="btn-zowsky-primary inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
                  >
                    Solicitar orçamento
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="M13 6l6 6-6 6" />
                    </svg>
                  </button>

                  <a
                    href="#servicos"
                    className="inline-flex w-full sm:w-auto items-center justify-center rounded-lg border border-[#27272A] bg-[#121215]/70 px-6 py-3.5 text-sm font-medium text-[#FAFAFA] whitespace-nowrap shrink-0 transition-all duration-150 hover:border-amber-500/45 hover:bg-[#18181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70"
                  >
                    Conheça nossos serviços
                  </a>
                </div>

                {/* Indicadores técnicos enxutos */}
                <div className="mt-10 grid grid-cols-3 gap-5 border-t border-[#27272A] pt-6 max-w-lg">
                  <div>
                    <p className="text-xl sm:text-2xl font-semibold tracking-tight text-[#FAFAFA] tabular-nums">
                      &lt; 0,8s
                    </p>
                    <p className="mt-1 text-xs text-[#A1A1AA]">
                      Carregamento médio
                    </p>
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-semibold tracking-tight text-[#FAFAFA] tabular-nums">
                      99,9%
                    </p>
                    <p className="mt-1 text-xs text-[#A1A1AA]">
                      Disponibilidade
                    </p>
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-semibold tracking-tight text-[#FAFAFA] tabular-nums">
                      100%
                    </p>
                    <p className="mt-1 text-xs text-[#A1A1AA]">
                      Sob medida
                    </p>
                  </div>
                </div>
              </div>

              {/* Coluna direita: Dashboard SaaS dark mode em HTML/Tailwind */}
              <div className="lg:col-span-6">
                <HeroDashboard />
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SERVIÇOS — Websites, Landing Pages e Automações com n8n
        ================================================================= */}
        <section id="servicos" className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-amber-400">
                Especialidades técnicas
              </p>
              <h2 className="headline-balance mt-3 text-[clamp(1.85rem,3.4vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#FAFAFA]">
                Soluções construídas para gerar resultado real.
              </h2>
              <p className="mt-4 text-[16px] leading-[1.65] text-[#A1A1AA]">
                Do primeiro rascunho de arquitetura até o deploy em produção, cada entrega da ZowSky prioriza clareza, rapidez e manutenibilidade.
              </p>
            </div>

            {/* Bento Grid assimétrico para destaque hierárquico */}
            <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Card 01: Desenvolvimento de Websites */}
              <article className="group relative flex flex-col justify-between rounded-2xl border border-[#27272A] bg-[#121215] p-7 sm:p-8 lg:col-span-7 transition-all duration-200 hover:border-amber-500/45 hover:shadow-[0_0_32px_rgba(245,158,11,0.08)]">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-400 transition-colors duration-200 group-hover:border-amber-500/50 group-hover:bg-amber-500/15">
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="4" width="18" height="16" rx="2" />
                        <path d="M3 9h18" />
                        <path d="M8 14l2 2-2 2" />
                        <path d="M13 18h3" />
                      </svg>
                    </div>
                    <span className="text-xs font-medium text-[#A1A1AA] tabular-nums">01</span>
                  </div>

                  <h3 className="mt-6 text-xl sm:text-2xl font-semibold tracking-tight text-[#FAFAFA]">
                    Desenvolvimento de Websites
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#A1A1AA]">
                    Sites institucionais, portais e plataformas web desenvolvidos com código limpo, arquitetura escalável e base técnica pronta para SEO e crescimento orgânico.
                  </p>

                  {/* Lista objetiva separada por hairline */}
                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 divide-y sm:divide-y-0 border-t border-[#27272A] pt-5 text-sm text-[#A1A1AA]">
                    <p className="py-1.5 text-[#FAFAFA]/90">Arquitetura moderna em React e TypeScript</p>
                    <p className="py-1.5 text-[#FAFAFA]/90">Otimização para Core Web Vitals</p>
                    <p className="py-1.5 text-[#FAFAFA]/90">Design responsivo sob medida para sua marca</p>
                    <p className="py-1.5 text-[#FAFAFA]/90">Código proprietário de fácil manutenção</p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#27272A]/70 flex items-center justify-between">
                  <span className="text-xs text-[#A1A1AA]">Institucional · Plataformas · Portais</span>
                  <button
                    type="button"
                    onClick={() => openContact('Desenvolvimento de Website')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-400 transition-colors hover:text-amber-300 cursor-pointer whitespace-nowrap"
                  >
                    Solicitar proposta
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="M13 6l6 6-6 6" />
                    </svg>
                  </button>
                </div>
              </article>

              {/* Card 02: Landing Pages */}
              <article className="group relative flex flex-col justify-between rounded-2xl border border-[#27272A] bg-[#121215] p-7 sm:p-8 lg:col-span-5 transition-all duration-200 hover:border-amber-500/45 hover:shadow-[0_0_32px_rgba(245,158,11,0.08)]">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-400 transition-colors duration-200 group-hover:border-amber-500/50 group-hover:bg-amber-500/15">
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 17l6-6 4 4 8-8" />
                        <path d="M15 7h6v6" />
                      </svg>
                    </div>
                    <span className="text-xs font-medium text-[#A1A1AA] tabular-nums">02</span>
                  </div>

                  <h3 className="mt-6 text-xl sm:text-2xl font-semibold tracking-tight text-[#FAFAFA]">
                    Landing Pages
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#A1A1AA]">
                    Páginas focadas em captação de leads e validação de ofertas, combinando hierarquia visual clara, carregamento instantâneo e leitura fluida em qualquer dispositivo.
                  </p>

                  <div className="mt-7 border-t border-[#27272A] pt-5 space-y-2 text-sm text-[#FAFAFA]/90">
                    <p>Estrutura persuasiva orientada à ação</p>
                    <p>Pronta para campanhas de tráfego pago</p>
                    <p>Integração direta com formulários e CRM</p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#27272A]/70 flex items-center justify-between">
                  <span className="text-xs text-[#A1A1AA]">Lançamentos · Captação</span>
                  <button
                    type="button"
                    onClick={() => openContact('Landing Page de Alta Conversão')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-400 transition-colors hover:text-amber-300 cursor-pointer whitespace-nowrap"
                  >
                    Solicitar proposta
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="M13 6l6 6-6 6" />
                    </svg>
                  </button>
                </div>
              </article>

              {/* Card 03: Automações com n8n */}
              <article className="group relative flex flex-col justify-between rounded-2xl border border-[#27272A] bg-[#121215] p-7 sm:p-8 lg:col-span-7 transition-all duration-200 hover:border-amber-500/45 hover:shadow-[0_0_32px_rgba(245,158,11,0.08)]">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-400 transition-colors duration-200 group-hover:border-amber-500/50 group-hover:bg-amber-500/15">
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="6" cy="6" r="3" />
                        <circle cx="18" cy="6" r="3" />
                        <circle cx="12" cy="18" r="3" />
                        <path d="M9 6h6" />
                        <path d="M7.5 8.6L10.5 15.4" />
                        <path d="M16.5 8.6L13.5 15.4" />
                      </svg>
                    </div>
                    <span className="text-xs font-medium text-[#A1A1AA] tabular-nums">03</span>
                  </div>

                  <h3 className="mt-6 text-xl sm:text-2xl font-semibold tracking-tight text-[#FAFAFA]">
                    Automações com n8n
                  </h3>

                  <p className="mt-3 text-[15px] leading-[1.65] text-[#A1A1AA]">
                    Elimine tarefas manuais e conecte suas ferramentas de venda, atendimento e operação em fluxos confiáveis usando n8n. Reduza erros humanos e ganhe tempo todos os dias.
                  </p>

                  {/* Representação visual do fluxo n8n em HTML/CSS */}
                  <div className="mt-6 rounded-xl border border-[#27272A] bg-[#09090B]/80 p-4">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 items-center">
                      <div className="rounded-lg border border-[#27272A] bg-[#121215] px-2.5 py-2.5 text-center">
                        <p className="text-[10px] text-amber-400 tabular-nums">Etapa 1</p>
                        <p className="mt-0.5 text-xs font-medium text-[#FAFAFA]">Novo Lead</p>
                      </div>
                      <div className="rounded-lg border border-amber-500/35 bg-amber-500/[0.06] px-2.5 py-2.5 text-center">
                        <p className="text-[10px] text-amber-400 tabular-nums">Etapa 2</p>
                        <p className="mt-0.5 text-xs font-medium text-[#FAFAFA]">Validação</p>
                      </div>
                      <div className="rounded-lg border border-[#27272A] bg-[#121215] px-2.5 py-2.5 text-center">
                        <p className="text-[10px] text-amber-400 tabular-nums">Etapa 3</p>
                        <p className="mt-0.5 text-xs font-medium text-[#FAFAFA]">CRM</p>
                      </div>
                      <div className="rounded-lg border border-[#27272A] bg-[#121215] px-2.5 py-2.5 text-center">
                        <p className="text-[10px] text-amber-400 tabular-nums">Etapa 4</p>
                        <p className="mt-0.5 text-xs font-medium text-[#FAFAFA]">Alerta</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#27272A]/70 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-[#A1A1AA]">Webhooks · CRM · WhatsApp</span>
                  <button
                    type="button"
                    onClick={() => openContact('Automações com n8n')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-400 transition-colors hover:text-amber-300 cursor-pointer whitespace-nowrap"
                  >
                    Mapear minha automação
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="M13 6l6 6-6 6" />
                    </svg>
                  </button>
                </div>
              </article>

              {/* Card 04: Registro de Marca e Software (INPI) */}
              <article className="group relative flex flex-col justify-between rounded-2xl border border-[#27272A] bg-[#121215] p-7 sm:p-8 lg:col-span-5 transition-all duration-200 hover:border-amber-500/45 hover:shadow-[0_0_32px_rgba(245,158,11,0.08)]">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-400 transition-colors duration-200 group-hover:border-amber-500/50 group-hover:bg-amber-500/15">
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 2.5l7.5 3.1v6.2c0 4.8-3.2 8.7-7.5 10.1-4.3-1.4-7.5-5.3-7.5-10.1V5.6L12 2.5z" />
                        <path d="M8.8 12.3l2.2 2.2 4.5-4.6" />
                      </svg>
                    </div>
                    <span className="text-xs font-medium text-[#A1A1AA] tabular-nums">04</span>
                  </div>

                  <h3 className="mt-6 text-xl sm:text-2xl font-semibold tracking-tight text-[#FAFAFA]">
                    Registro de Marca e Software
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#A1A1AA]">
                    Protocolamos e acompanhamos o seu pedido de registro de marca e de programa de computador junto ao INPI, protegendo legalmente o que a sua empresa constrói.
                  </p>

                  <div className="mt-7 border-t border-[#27272A] pt-5 space-y-2 text-sm text-[#FAFAFA]/90">
                    <p>Protocolo e acompanhamento no INPI</p>
                    <p>Registro de marca nominativa e mista</p>
                    <p>Registro de código-fonte de software</p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#27272A]/70 flex items-center justify-between gap-2">
                  <span className="text-xs text-[#A1A1AA]">Novo serviço · INPI</span>
                  <button
                    type="button"
                    onClick={() => openContact('Registro de Marca e Software (INPI)')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-400 transition-colors hover:text-amber-300 cursor-pointer whitespace-nowrap"
                  >
                    Proteger ativos
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="M13 6l6 6-6 6" />
                    </svg>
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* =================================================================
            COMPONENTE 2: FAIXA DE DESTAQUE INPI COM BORDA ANIMADA
        ================================================================= */}
        <InpiSpotlight />

        {/* =================================================================
            DIFERENCIAIS — Grade arquitetural com bordas hairline
        ================================================================= */}
        <section
          id="diferenciais"
          className="border-y border-[#27272A]/80 bg-[#18181B]/35 py-24 sm:py-32"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-amber-400">
                Padrão de engenharia
              </p>
              <h2 className="headline-balance mt-3 text-[clamp(1.85rem,3.4vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#FAFAFA]">
                Construído com rigor nos detalhes que sustentam o negócio.
              </h2>
            </div>

            {/* Grade 3x2 com divisórias sutis em vez de cartões empilhados */}
            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#27272A]">
              {/* 1. Desenvolvimento sob medida */}
              <div className="border-r border-b border-[#27272A] bg-[#09090B]/40 p-7 sm:p-8 transition-colors duration-200 hover:bg-[#121215]/90">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#27272A] bg-[#121215] text-amber-400">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 9l-4 3 4 3" />
                    <path d="M16 9l4 3-4 3" />
                    <path d="M13 6l-2 12" />
                  </svg>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#FAFAFA]">
                  Desenvolvimento sob medida
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#A1A1AA]">
                  Nada de templates engessados. Cada interface e fluxo técnico nasce a partir do objetivo real da sua operação.
                </p>
              </div>

              {/* 2. Performance */}
              <div className="border-r border-b border-[#27272A] bg-[#09090B]/40 p-7 sm:p-8 transition-colors duration-200 hover:bg-[#121215]/90">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#27272A] bg-[#121215] text-amber-400">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                  </svg>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#FAFAFA]">
                  Performance
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#A1A1AA]">
                  Código leve, ativos otimizados e renderização ágil para reduzir abandono e elevar a taxa de conversão.
                </p>
              </div>

              {/* 3. SEO */}
              <div className="border-r border-b border-[#27272A] bg-[#09090B]/40 p-7 sm:p-8 transition-colors duration-200 hover:bg-[#121215]/90">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#27272A] bg-[#121215] text-amber-400">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-3.5-3.5" />
                  </svg>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#FAFAFA]">
                  SEO
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#A1A1AA]">
                  Estrutura semântica, hierarquia de títulos correta e metadados técnicos preparados para boa indexação nos buscadores.
                </p>
              </div>

              {/* 4. Responsividade */}
              <div className="border-r border-b border-[#27272A] bg-[#09090B]/40 p-7 sm:p-8 transition-colors duration-200 hover:bg-[#121215]/90">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#27272A] bg-[#121215] text-amber-400">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="13" height="12" rx="1.5" />
                    <rect x="16" y="10" width="5" height="10" rx="1" />
                    <path d="M7 20h5" />
                  </svg>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#FAFAFA]">
                  Responsividade
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#A1A1AA]">
                  Experiência consistente em celulares, tablets e telas amplas, com tipografia legível e navegação natural ao toque.
                </p>
              </div>

              {/* 5. Integrações */}
              <div className="border-r border-b border-[#27272A] bg-[#09090B]/40 p-7 sm:p-8 transition-colors duration-200 hover:bg-[#121215]/90">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#27272A] bg-[#121215] text-amber-400">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M10 13a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1.5 1.5" />
                    <path d="M14 11a4 4 0 0 0-5.66 0l-3 3a4 4 0 1 0 5.66 5.66l1.5-1.5" />
                  </svg>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#FAFAFA]">
                  Integrações
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#A1A1AA]">
                  Conexão direta com CRMs, gateways de pagamento, APIs externas e rotinas de automação via webhooks e n8n.
                </p>
              </div>

              {/* 6. Suporte */}
              <div className="border-r border-b border-[#27272A] bg-[#09090B]/40 p-7 sm:p-8 transition-colors duration-200 hover:bg-[#121215]/90">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#27272A] bg-[#121215] text-amber-400">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#FAFAFA]">
                  Suporte
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#A1A1AA]">
                  Acompanhamento direto com quem escreveu o projeto para ajustes, evolução contínua e estabilidade em produção.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            PROCESSO — Timeline de 4 etapas
        ================================================================= */}
        <section id="processo" className="py-24 sm:py-32">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-amber-400">
                Método de trabalho
              </p>
              <h2 className="headline-balance mt-3 text-[clamp(1.85rem,3.4vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#FAFAFA]">
                Do conceito ao lançamento em quatro etapas claras.
              </h2>
            </div>

            <div className="relative mt-16">
              {/* Linha horizontal conectora (desktop) */}
              <div
                className="pointer-events-none hidden lg:block absolute top-5 left-5 right-5 h-px bg-gradient-to-r from-amber-500/70 via-[#27272A] to-amber-500/40"
                aria-hidden="true"
              />
              {/* Linha vertical conectora (mobile) */}
              <div
                className="pointer-events-none lg:hidden absolute top-5 bottom-5 left-5 w-px bg-gradient-to-b from-amber-500/70 via-[#27272A] to-transparent"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-8">
                {/* Etapa 1: Descoberta */}
                <div className="relative pl-14 lg:pl-0">
                  <div className="absolute left-0 top-0 lg:static flex h-10 w-10 items-center justify-center rounded-full border border-amber-500/55 bg-[#09090B] text-xs font-semibold text-amber-400 tabular-nums shadow-[0_0_20px_rgba(245,158,11,0.16)]">
                    01
                  </div>
                  <h3 className="lg:mt-6 text-lg font-semibold tracking-tight text-[#FAFAFA]">
                    1. Descoberta
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[#A1A1AA]">
                    Mapeamos objetivos de negócio, público, gargalos operacionais e requisitos essenciais para o projeto.
                  </p>
                  <p className="mt-3 text-xs text-amber-400/90">
                    Briefing · Diagnóstico técnico
                  </p>
                </div>

                {/* Etapa 2: Planejamento */}
                <div className="relative pl-14 lg:pl-0">
                  <div className="absolute left-0 top-0 lg:static flex h-10 w-10 items-center justify-center rounded-full border border-[#27272A] bg-[#121215] text-xs font-semibold text-[#FAFAFA] tabular-nums">
                    02
                  </div>
                  <h3 className="lg:mt-6 text-lg font-semibold tracking-tight text-[#FAFAFA]">
                    2. Planejamento
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[#A1A1AA]">
                    Definimos arquitetura, escopo fechado, cronograma de entregas e a direção visual da interface antes de codificar.
                  </p>
                  <p className="mt-3 text-xs text-[#A1A1AA]">
                    Protótipo · Arquitetura · Prazo
                  </p>
                </div>

                {/* Etapa 3: Desenvolvimento */}
                <div className="relative pl-14 lg:pl-0">
                  <div className="absolute left-0 top-0 lg:static flex h-10 w-10 items-center justify-center rounded-full border border-[#27272A] bg-[#121215] text-xs font-semibold text-[#FAFAFA] tabular-nums">
                    03
                  </div>
                  <h3 className="lg:mt-6 text-lg font-semibold tracking-tight text-[#FAFAFA]">
                    3. Desenvolvimento
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[#A1A1AA]">
                    Construímos o front-end, integrações e fluxos n8n em ciclos curtos com atualizações transparentes do progresso.
                  </p>
                  <p className="mt-3 text-xs text-[#A1A1AA]">
                    Código limpo · Revisões
                  </p>
                </div>

                {/* Etapa 4: Entrega */}
                <div className="relative pl-14 lg:pl-0">
                  <div className="absolute left-0 top-0 lg:static flex h-10 w-10 items-center justify-center rounded-full border border-amber-500/45 bg-[#121215] text-xs font-semibold text-amber-400 tabular-nums">
                    04
                  </div>
                  <h3 className="lg:mt-6 text-lg font-semibold tracking-tight text-[#FAFAFA]">
                    4. Entrega
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[#A1A1AA]">
                    Publicamos em produção após testes de responsividade, performance e validação ponta a ponta das automações.
                  </p>
                  <p className="mt-3 text-xs text-amber-400/90">
                    Deploy · Testes · Acompanhamento
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            CTA FINAL — Seção de conversão com brilho radial âmbar suave
        ================================================================= */}
        <section
          id="contato"
          className="relative overflow-hidden border-t border-[#27272A]/80 py-24 sm:py-32"
        >
          {/* Brilho radial âmbar/dourado suave ao fundo */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_50%,rgba(245,158,11,0.14),rgba(217,119,6,0.04)_45%,transparent_75%)]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-medium text-amber-400">
                Próximo passo
              </p>

              <h2 className="headline-balance mt-4 text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#FAFAFA]">
                Vamos transformar sua ideia em software.
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-[16px] sm:text-[17px] leading-[1.65] text-[#A1A1AA]">
                Conte o que sua empresa precisa tirar do papel. A equipe da ZowSky avalia o cenário e propõe o caminho técnico mais direto para lançar com qualidade.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => openContact('Projeto sob medida')}
                  className="btn-zowsky-primary inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg px-7 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
                >
                  Falar com um especialista
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="M13 6l6 6-6 6" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-[#27272A] bg-[#121215]/80 px-5 py-3.5 text-sm font-medium text-[#A1A1AA] whitespace-nowrap shrink-0 transition-colors hover:border-amber-500/45 hover:text-[#FAFAFA] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70"
                >
                  {emailCopied ? 'E-mail copiado!' : 'contato@zowsky.com.br'}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =================================================================
          RODAPÉ MINIMALISTA
      ================================================================= */}
      <footer className="border-t border-[#27272A] bg-[#09090B] py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            {/* Marca e texto institucional */}
            <div className="max-w-sm">
              <a href="#inicio" className="inline-flex items-center">
                <ZowskyLogo size="sm" />
              </a>
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                Software house focada em websites modernos, landing pages de alta conversão, automações com n8n e registro de marca e software no INPI.
              </p>
            </div>

            {/* Links e redes sociais */}
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-12">
              <nav className="flex items-center gap-6 text-sm text-[#A1A1AA]" aria-label="Links do rodapé">
                <a href="#inicio" className="transition-colors hover:text-[#FAFAFA] whitespace-nowrap">
                  Início
                </a>
                <a href="#servicos" className="transition-colors hover:text-[#FAFAFA] whitespace-nowrap">
                  Serviços
                </a>
                <a href="#registro-inpi" className="transition-colors hover:text-[#FAFAFA] whitespace-nowrap">
                  Registro INPI
                </a>
                <a href="#contato" className="transition-colors hover:text-[#FAFAFA] whitespace-nowrap">
                  Contato
                </a>
              </nav>

              <div className="flex items-center gap-3">
                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram da ZowSky"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#27272A] bg-[#121215] text-[#A1A1AA] transition-colors hover:border-amber-500/50 hover:text-amber-400"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn da ZowSky"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#27272A] bg-[#121215] text-[#A1A1AA] transition-colors hover:border-amber-500/50 hover:text-amber-400"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub da ZowSky"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#27272A] bg-[#121215] text-[#A1A1AA] transition-colors hover:border-amber-500/50 hover:text-amber-400"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 19c-4.5 1.4-4.5-2.5-6-3m12 6v-3.5a3 3 0 0 0-.9-2.3c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.5s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0C5.2 1.6 4 2 4 2a4.8 4.8 0 0 0-.1 3.5A5.2 5.2 0 0 0 2.5 9.1c0 5.2 3.2 6.4 6.2 6.7a3 3 0 0 0-.9 2.3V22" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-[#27272A]/80 pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-[#A1A1AA]">
            <p>© 2026 ZowSky. Todos os direitos reservados.</p>
            <p>Websites · Landing Pages · n8n · Registro de Marca e Software</p>
          </div>
        </div>
      </footer>

      {/* =================================================================
          COMPONENTE 1: SELO FIXO "NOVO SERVIÇO"
      ================================================================= */}
      <NewServiceBadge />

      {/* Modal interativo de orçamento */}
      <ContactModal
        isOpen={contactOpen}
        defaultService={selectedService}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
