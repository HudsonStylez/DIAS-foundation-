interface JadaiStudiosMarkProps {
  variant?: 'compact' | 'footer';
  className?: string;
}

export function JadaiStudiosMark({
  variant = 'compact',
  className = '',
}: JadaiStudiosMarkProps) {
  if (variant === 'compact') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${className}`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <polygon
            points="12,2 21,7 21,17 12,22 3,17 3,7"
            stroke="#C9A84C"
            strokeWidth="1.8"
            fill="rgba(201, 168, 76, 0.1)"
          />
          <path
            d="M8.5 9.5L11.5 12L8.5 14.5M12.5 14.5H15.5"
            stroke="#00FF66"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-[#8A6D22] dark:text-[#C9A84C]">
          Jadai Studios
        </span>
      </span>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#C9A84C]/45 bg-[#020503] shadow-[0_0_24px_-6px_rgba(201,168,76,0.35)] shrink-0">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <polygon
            points="12,1.8 21.2,7 21.2,17 12,22.2 2.8,17 2.8,7"
            stroke="#C9A84C"
            strokeWidth="1.6"
            fill="rgba(201, 168, 76, 0.08)"
          />
          <path
            d="M8 9.2L11.4 12L8 14.8M12.6 14.8H16.2"
            stroke="#00FF66"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="text-left leading-tight">
        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500 dark:text-[#9AA6B8]">
          Crafted &amp; Engineered by
        </span>
        <span className="block font-serif-display text-sm font-bold tracking-wider text-[#8A6D22] dark:text-[#C9A84C]">
          JADAI STUDIOS
        </span>
      </div>
    </div>
  );
}
