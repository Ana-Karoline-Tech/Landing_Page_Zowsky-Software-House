interface ZowskyLogoProps {
  size?: 'sm' | 'md';
}

export function ZowskyLogo({ size = 'md' }: ZowskyLogoProps) {
  const frameClass = size === 'sm' ? 'h-9 w-9 rounded-[10px]' : 'h-10 w-10 rounded-[11px]';
  const textClass =
    size === 'sm'
      ? 'text-[17px] font-semibold tracking-[-0.03em] text-[#FAFAFA]'
      : 'text-[19px] font-semibold tracking-[-0.03em] text-[#FAFAFA]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      {/* Logotipo oficial ZowSky: monograma ZW dentro do anel de Saturno em âmbar */}
      <span
        className={`${frameClass} relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-[#27272A]/90 bg-[#070708] shadow-[0_2px_12px_rgba(0,0,0,0.5)]`}
      >
        <img
          src="/assets/aistudio/image_4e4fba6a_568e7ae3.jpg"
          alt="Símbolo ZowSky com ZW dentro de Saturno"
          referrerPolicy="no-referrer"
          className="h-full w-full scale-[1.22] object-cover"
        />
      </span>

      <span className={textClass}>ZowSky &trade;</span>
    </span>
  );
}
