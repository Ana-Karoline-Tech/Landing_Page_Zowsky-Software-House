import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';

interface ContactModalProps {
  isOpen: boolean;
  defaultService: string;
  onClose: () => void;
}

export function ContactModal({ isOpen, defaultService, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(defaultService || 'Desenvolvimento de Website');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setService(defaultService || 'Desenvolvimento de Website');
      setError('');
      setSubmitted(false);
    }
  }, [isOpen, defaultService]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName) {
      setError('Informe seu nome para continuarmos.');
      return;
    }

    if (!emailPattern.test(trimmedEmail)) {
      setError('Informe um e-mail corporativo ou pessoal válido.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setName('');
    setEmail('');
    setDetails('');
    setError('');
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-contato-titulo"
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-[#27272A] bg-[#121215] p-6 sm:p-8 shadow-[0_32px_100px_rgba(0,0,0,0.85)] animate-fade-up"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Fechar janela de orçamento"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-[#A1A1AA] transition-colors hover:border-[#27272A] hover:bg-[#18181B] hover:text-[#FAFAFA] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70"
        >
          <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M6 6L18 18" />
            <path d="M18 6L6 18" />
          </svg>
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-amber-500/35 bg-amber-500/10 text-amber-400">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <h3 id="modal-contato-titulo" className="text-xl font-semibold tracking-tight text-[#FAFAFA]">
              Solicitação registrada
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
              Obrigado, <span className="text-[#FAFAFA] font-medium">{name}</span>. Nossa equipe técnica analisará sua demanda de <span className="text-amber-400">{service}</span> e retornará em breve para <span className="text-[#FAFAFA]">{email}</span>.
            </p>
            <p className="mt-3 text-xs text-[#A1A1AA]">
              Esta demonstração mantém os dados apenas nesta sessão do navegador.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="btn-zowsky-primary mt-6 inline-flex items-center justify-center rounded-lg px-6 py-2.5 text-sm font-semibold cursor-pointer"
            >
              Voltar para a página
            </button>
          </div>
        ) : (
          <div>
            <p className="text-xs font-medium text-amber-400">Atendimento técnico · ZowSky</p>
            <h3 id="modal-contato-titulo" className="mt-1.5 text-2xl font-semibold tracking-tight text-[#FAFAFA]">
              Solicitar orçamento
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
              Conte brevemente sobre o projeto. Respondemos com uma estimativa clara de escopo e prazo.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
              <div>
                <label htmlFor="zowsky-nome" className="block text-xs font-medium text-[#FAFAFA] mb-1.5">
                  Nome completo
                </label>
                <input
                  id="zowsky-nome"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Ex.: Mariana Souza"
                  className="w-full rounded-lg border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder:text-[#A1A1AA]/55 transition-colors focus:border-amber-500/70 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                />
              </div>

              <div>
                <label htmlFor="zowsky-email" className="block text-xs font-medium text-[#FAFAFA] mb-1.5">
                  E-mail
                </label>
                <input
                  id="zowsky-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="voce@empresa.com.br"
                  className="w-full rounded-lg border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder:text-[#A1A1AA]/55 transition-colors focus:border-amber-500/70 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                />
              </div>

              <div>
                <label htmlFor="zowsky-servico" className="block text-xs font-medium text-[#FAFAFA] mb-1.5">
                  Foco do projeto
                </label>
                <select
                  id="zowsky-servico"
                  value={service}
                  onChange={(event) => setService(event.target.value)}
                  className="w-full rounded-lg border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-sm text-[#FAFAFA] transition-colors focus:border-amber-500/70 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                >
                  <option value="Desenvolvimento de Website">Desenvolvimento de Website</option>
                  <option value="Landing Page de Alta Conversão">Landing Page de Alta Conversão</option>
                  <option value="Automações com n8n">Automações com n8n</option>
                  <option value="Registro de Marca e Software (INPI)">Registro de Marca e Software (INPI)</option>
                  <option value="Projeto sob medida">Projeto sob medida</option>
                </select>
              </div>

              <div>
                <label htmlFor="zowsky-detalhes" className="block text-xs font-medium text-[#FAFAFA] mb-1.5">
                  Resumo da ideia
                </label>
                <textarea
                  id="zowsky-detalhes"
                  rows={3}
                  value={details}
                  onChange={(event) => setDetails(event.target.value)}
                  placeholder="Descreva o objetivo principal, integrações desejadas ou prazo estimado."
                  className="w-full resize-none rounded-lg border border-[#27272A] bg-[#09090B] px-3.5 py-2.5 text-sm text-[#FAFAFA] placeholder:text-[#A1A1AA]/55 transition-colors focus:border-amber-500/70 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-amber-400" role="alert">
                  {error}
                </p>
              )}

              <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="inline-flex items-center justify-center rounded-lg border border-[#27272A] bg-transparent px-5 py-2.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:border-[#3f3f46] hover:text-[#FAFAFA] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn-zowsky-primary inline-flex items-center justify-center rounded-lg px-6 py-2.5 text-sm font-semibold cursor-pointer"
                >
                  Enviar solicitação
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
