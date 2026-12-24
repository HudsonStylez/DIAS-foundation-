import React, { useEffect, useState } from 'react';

interface FluentSectionProps {
  children: React.ReactNode;
  className?: string;
  blur?: number;
  opacity?: number;
  border?: boolean;
  accent?: 'cyan' | 'emerald' | 'violet' | 'amber';
  padding?: string;
  animateIn?: boolean;
}

/**
 * FluentSection — Futuristic glass container with adaptive gradient mesh background.
 * Provides translucent backdrop-blur surfaces, subtle accent glows, and entrance animation.
 */
export function FluentSection({
  children,
  className = '',
  blur = 20,
  opacity = 0.06,
  border = true,
  accent = 'cyan',
  padding = 'py-12 sm:py-16',
  animateIn = true,
}: FluentSectionProps) {
  const [visible, setVisible] = useState(!animateIn);

  useEffect(() => {
    if (animateIn) {
      const timer = setTimeout(() => setVisible(true), 100);
      return () => clearTimeout(timer);
    }
  }, [animateIn]);

  const accentColors: Record<string, { glow: string; mesh: string }> = {
    cyan: { glow: 'rgba(6, 182, 212, 0.15)', mesh: 'bg-cyan-500/10' },
    emerald: { glow: 'rgba(16, 185, 129, 0.15)', mesh: 'bg-emerald-500/10' },
    violet: { glow: 'rgba(139, 92, 246, 0.15)', mesh: 'bg-violet-500/10' },
    amber: { glow: 'rgba(245, 158, 11, 0.15)', mesh: 'bg-amber-500/10' },
  };

  const { glow, mesh } = accentColors[accent];

  return (
    <section
      className={`relative overflow-hidden isolate ${padding} ${className}`}
    >
      {/* Adaptive gradient mesh background — floats and pulses behind content */}
      <div className="absolute inset-0 -z-10 pointer-events-none opacity-40">
        <div
          className={`absolute top-0 left-1/3 w-[600px] h-[600px] rounded-full blur-[120px] ${mesh} animate-pulse`}
          style={{ animationDelay: '0s', animationDuration: '20s' }}
        />
        <div
          className={`absolute bottom-0 right-1/3 w-[500px] h-[500px] rounded-full blur-[100px] ${mesh === 'bg-cyan-500/10' ? 'bg-violet-500/8' : 'bg-cyan-500/8'} animate-pulse`}
          style={{ animationDelay: '6s', animationDuration: '18s' }}
        />
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] rounded-full blur-[80px] ${glow ? 'bg-gradient-to-r from-transparent via-' + accent + '-500/20 to-transparent' : ''}`}
          style={{ animationDelay: '3s', animationDuration: '22s' }}
        />
      </div>

      {/* Main fluent glass surface */}
      <div
        className={`
          relative z-10 mx-auto max-w-7xl
          ${backdropBlur(blur)}
          bg-gradient-to-b from-[var(--glass-surface)] to-[var(--glass-surface-secondary)]
          border border-[var(--glass-border)]
          rounded-3xl
          shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4)]
          ${border ? 'border-solid' : 'border-transparent'}
          transition-all duration-700 ease-out
          ${animateIn && !visible ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'}
        `}
      >
        {children}
      </div>
    </section>
  );
}

function backdropBlur(blur: number): string {
  if (blur <= 0) return 'backdrop-blur-none';
  return `backdrop-blur-[${blur}px] -webkit-backdrop-blur-[${blur}px]`;
}