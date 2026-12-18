import { useId } from 'react';

interface DiasLogoMarkProps {
  variant?: 'emblem' | 'navbar' | 'full';
  className?: string;
}

/**
 * High-definition 12-meridian DIAS globe-in-D vector emblem featured on the
 * Douglas Institute for Advanced Studies flier ("Knowledge Without Limits"),
 * framed in translucent orbital glass that blends dynamically with the matrix backdrop.
 */
export function DiasLogoMark({
  variant = 'emblem',
  className = '',
}: DiasLogoMarkProps) {
  const uid = useId().replace(/:/g, '');
  const glassGradId = `dias-glass-${uid}`;
  const goldGradId = `dias-gold-${uid}`;
  const orbGradId = `dias-orb-${uid}`;

  const emblem = (
    <span className="relative inline-flex items-center justify-center shrink-0 group">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-xl bg-gradient-to-r from-emerald-500/20 via-amber-400/25 to-cyan-400/20 blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-500"
      />
      <svg
        viewBox="0 0 80 48"
        aria-hidden="true"
        className={
          variant === 'navbar'
            ? 'relative h-9 w-[60px] shrink-0 drop-shadow-[0_2px_10px_rgba(6,182,212,0.22)]'
            : variant === 'full'
            ? 'relative h-14 w-[92px] shrink-0 drop-shadow-[0_4px_16px_rgba(201,168,76,0.28)]'
            : 'relative h-10 w-16 shrink-0 drop-shadow-[0_2px_10px_rgba(0,255,102,0.18)]'
        }
        fill="none"
      >
        <defs>
          <linearGradient id={glassGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#071A38" stopOpacity="0.72" />
            <stop offset="52%" stopColor="#0D284E" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#051326" stopOpacity="0.76" />
          </linearGradient>
          <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#C9A84C" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
          <radialGradient id={orbGradId} cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#132D58" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#061224" stopOpacity="0.96" />
          </radialGradient>
        </defs>

        {/* Translucent Glass Plate */}
        <rect
          x="1.5"
          y="1.5"
          width="77"
          height="45"
          rx="10"
          fill={`url(#${glassGradId})`}
          stroke={`url(#${goldGradId})`}
          strokeWidth="1.35"
        />

        {/* Subtle Inner Architectural Hairline Frame */}
        <rect
          x="3.5"
          y="3.5"
          width="73"
          height="41"
          rx="8"
          stroke="#FFFFFF"
          strokeOpacity="0.16"
          strokeWidth="0.65"
        />

        {/* Serif D enclosing the HD 12-meridian vector globe */}
        <path
          d="M10 11h9.5c7.8 0 12.8 5.2 12.8 13s-5 13-12.8 13H10V11Z"
          stroke="#F8FAFC"
          strokeWidth="2.5"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Rotating Outer Calibration Orbit */}
        <g transform="translate(20.5, 24)">
          <circle
            r="9.6"
            stroke="#22D3EE"
            strokeOpacity="0.45"
            strokeWidth="0.7"
            strokeDasharray="2.5 3.5"
            className="animate-stark-orbit-cw"
          />
          <circle
            cx="0"
            cy="0"
            r="7.4"
            fill={`url(#${orbGradId})`}
            stroke="#FCD34D"
            strokeWidth="1.15"
          />
          {/* HD Meridian & Latitude Gridlines */}
          <ellipse cx="0" cy="0" rx="2.3" ry="7.3" stroke="#FDE68A" strokeWidth="0.75" />
          <ellipse cx="0" cy="0" rx="5.1" ry="7.3" stroke="#C9A84C" strokeOpacity="0.72" strokeWidth="0.65" />
          <line x1="0" y1="-7.3" x2="0" y2="7.3" stroke="#FDE68A" strokeOpacity="0.7" strokeWidth="0.6" />
          <line x1="-7.3" y1="0" x2="7.3" y2="0" stroke="#FDE68A" strokeWidth="0.85" />
          <line x1="-6.6" y1="-3.2" x2="6.6" y2="-3.2" stroke="#C9A84C" strokeWidth="0.7" />
          <line x1="-6.6" y1="3.2" x2="6.6" y2="3.2" stroke="#C9A84C" strokeWidth="0.7" />
          <line x1="-4.4" y1="-5.8" x2="4.4" y2="-5.8" stroke="#22D3EE" strokeOpacity="0.6" strokeWidth="0.55" />
          <line x1="-4.4" y1="5.8" x2="4.4" y2="5.8" stroke="#22D3EE" strokeOpacity="0.6" strokeWidth="0.55" />
        </g>

        {/* IAS Crisp Serif Lettering */}
        <text
          x="37.5"
          y="30.5"
          fill="#F8FAFC"
          fontFamily="Cinzel, Georgia, serif"
          fontSize="18.5"
          fontWeight="700"
          letterSpacing="1"
        >
          IAS
        </text>
        <line
          x1="37.5"
          y1="34.5"
          x2="70"
          y2="34.5"
          stroke={`url(#${goldGradId})`}
          strokeWidth="1.15"
        />
        <line
          x1="37.5"
          y1="37"
          x2="58"
          y2="37"
          stroke="#00FF66"
          strokeOpacity="0.55"
          strokeWidth="0.75"
        />
      </svg>
    </span>
  );

  if (variant === 'emblem') {
    return <span className={`inline-flex items-center ${className}`}>{emblem}</span>;
  }

  if (variant === 'navbar') {
    return (
      <span
        className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}
      >
        {emblem}
        <span className="font-serif-display text-sm sm:text-base font-bold tracking-wider">
          DIAS Foundation
        </span>
      </span>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3.5 ${className}`}>
      {emblem}
      <div className="text-left leading-tight">
        <span className="block font-serif-display text-sm sm:text-base font-bold tracking-wide text-slate-950 dark:text-[#E8ECF3]">
          DOUGLAS INSTITUTE FOR ADVANCED STUDIES
        </span>
        <span className="block font-mono text-[10px] tracking-[0.18em] text-[#8A6D22] dark:text-[#C9A84C] uppercase mt-0.5">
          KNOWLEDGE WITHOUT LIMITS
        </span>
      </div>
    </div>
  );
}
