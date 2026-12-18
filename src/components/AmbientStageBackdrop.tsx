import { useEffect, useMemo, useState } from 'react';
import {
  EVALUATOR_VISUAL_PATH,
  HERO_VISUAL_PATH,
  WORKSPACE_VISUAL_PATH,
} from '../data/curriculum';
import { ThemeMode } from '../types/programme';
import { TermuxMatrixCanvas } from './TermuxMatrixCanvas';

interface AmbientStageBackdropProps {
  activeBackgroundUrl: string;
  theme: ThemeMode;
  liteMode: boolean;
  matrixPaused: boolean;
  scrimOpacity: number;
}

export function AmbientStageBackdrop({
  activeBackgroundUrl,
  theme,
  liteMode,
  matrixPaused,
  scrimOpacity,
}: AmbientStageBackdropProps) {
  const slides = useMemo(() => {
    const candidates = [
      activeBackgroundUrl?.trim() || '',
      HERO_VISUAL_PATH,
      WORKSPACE_VISUAL_PATH,
      EVALUATOR_VISUAL_PATH,
    ].filter(Boolean);
    return Array.from(new Set(candidates));
  }, [activeBackgroundUrl]);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  useEffect(() => {
    setActiveSlideIndex(0);
  }, [slides]);

  useEffect(() => {
    if (liteMode || slides.length <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'hidden') return;
      setActiveSlideIndex((prev) => (prev + 1) % slides.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, [liteMode, slides.length]);

  const lightVeilOpacity = Math.max(0.76, Math.min(0.88, scrimOpacity));
  const darkVeilOpacity = Math.max(0.66, Math.min(0.86, scrimOpacity));

  const backdropBaseClass =
    theme === 'vignette'
      ? 'bg-[#090705]'
      : theme === 'dark'
      ? 'bg-[#04070D]'
      : 'bg-[#F7FAFE]';

  const veilBackground =
    theme === 'vignette'
      ? `radial-gradient(circle at 50% 24%, rgba(254, 240, 138, 0.24) 0%, rgba(245, 158, 11, 0.14) 24%, rgba(12, 16, 14, 0.68) 60%, rgba(3, 5, 7, 0.93) 100%), radial-gradient(circle at 82% 72%, rgba(0, 255, 102, 0.08), transparent 45%)`
      : theme === 'dark'
      ? `radial-gradient(circle at 72% 24%, rgba(6, 182, 212, 0.14), transparent 52%), linear-gradient(180deg, rgba(4, 7, 13, ${darkVeilOpacity}), rgba(4, 7, 13, ${Math.min(
          0.92,
          darkVeilOpacity + 0.08
        )}))`
      : `radial-gradient(circle at 75% 22%, rgba(224, 242, 254, 0.55), transparent 58%), linear-gradient(180deg, rgba(250, 252, 255, ${lightVeilOpacity}), rgba(244, 248, 253, ${Math.min(
          0.9,
          lightVeilOpacity + 0.06
        )}))`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-500 ${backdropBaseClass}`}
    >
      {/* Layer 0: Smooth Crossfading Sliding Architectural Photography */}
      {!liteMode && (
        <div className="absolute inset-0 z-0">
          {slides.map((src, idx) => {
            const isActive = idx === activeSlideIndex;
            return (
              <img
                key={src}
                src={src}
                alt=""
                referrerPolicy="no-referrer"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1800ms] ease-out ${
                  isActive
                    ? theme === 'dark'
                      ? 'opacity-35 animate-stark-ken-burns'
                      : theme === 'vignette'
                      ? 'opacity-38 animate-stark-ken-burns'
                      : 'opacity-26 animate-stark-ken-burns'
                    : 'opacity-0'
                }`}
              />
            );
          })}

          {/* Veil: Porcelain (Light), Obsidian HUD (Dark), or Sunrising/Sundering Vignette */}
          <div
            className="absolute inset-0 transition-all duration-500"
            style={{ background: veilBackground }}
          />
        </div>
      )}

      {/* Layer 1: Soft Aurora / Horizon Ambient Depth */}
      <div className="aurora-blur-layer absolute inset-0 z-[1]">
        {theme === 'vignette' ? (
          <>
            <div
              className={`absolute -top-24 left-1/2 -translate-x-1/2 h-[28rem] w-[38rem] rounded-full bg-amber-400/20 blur-3xl ${
                liteMode ? '' : 'animate-aurora-drift'
              }`}
            />
            <div
              className={`absolute top-1/4 left-1/4 h-[20rem] w-[20rem] rounded-full bg-rose-400/12 blur-3xl ${
                liteMode ? '' : 'animate-aurora-drift'
              }`}
            />
            <div className="absolute bottom-0 right-1/5 h-[22rem] w-[22rem] rounded-full bg-[#00FF66]/10 blur-3xl" />
          </>
        ) : theme === 'dark' ? (
          <>
            <div
              className={`absolute -top-44 left-1/4 h-[26rem] w-[26rem] rounded-full bg-[#00FF66]/10 blur-3xl ${
                liteMode ? '' : 'animate-aurora-drift'
              }`}
            />
            <div
              className={`absolute top-1/3 -right-32 h-[24rem] w-[24rem] rounded-full bg-cyan-500/12 blur-3xl ${
                liteMode ? '' : 'animate-aurora-drift'
              }`}
            />
            <div className="absolute bottom-0 left-1/3 h-[20rem] w-[20rem] rounded-full bg-[#C9A84C]/8 blur-3xl" />
          </>
        ) : (
          <>
            <div
              className={`absolute -top-36 left-1/5 h-[26rem] w-[26rem] rounded-full bg-cyan-300/16 blur-3xl ${
                liteMode ? '' : 'animate-aurora-drift'
              }`}
            />
            <div
              className={`absolute top-1/3 -right-24 h-[24rem] w-[24rem] rounded-full bg-emerald-300/14 blur-3xl ${
                liteMode ? '' : 'animate-aurora-drift'
              }`}
            />
            <div className="absolute bottom-0 left-1/3 h-[18rem] w-[18rem] rounded-full bg-[#C9A84C]/10 blur-3xl" />
          </>
        )}
      </div>

      {/* Layer 2: Kinetic Precision Architectural HUD */}
      {!liteMode && (
        <div className="stark-hud-layer absolute inset-0 z-[2] overflow-hidden">
          <div className="stark-grid-bg absolute inset-0 opacity-75" />

          {/* Sweeping Horizontal Calibration Beam */}
          <div
            className={`animate-stark-scan-sweep absolute left-0 right-0 h-24 ${
              theme === 'vignette'
                ? 'bg-gradient-to-b from-transparent via-amber-300/14 to-transparent'
                : theme === 'dark'
                ? 'bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent'
                : 'bg-gradient-to-b from-transparent via-cyan-600/8 to-transparent'
            }`}
          />

          {/* Orbital Architectural Calibration Rings */}
          <svg
            viewBox="0 0 1200 900"
            preserveAspectRatio="xMidYMid slice"
            className={`absolute inset-0 h-full w-full ${
              theme === 'vignette'
                ? 'text-amber-300/22'
                : theme === 'dark'
                ? 'text-cyan-400/20'
                : 'text-cyan-700/14'
            }`}
            fill="none"
          >
            <g transform="translate(880, 320)">
              <circle
                r="260"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeDasharray="6 10"
                className="animate-stark-orbit-cw origin-center"
              />
              <circle
                r="205"
                stroke="currentColor"
                strokeWidth="0.7"
                strokeDasharray="24 14"
                className="animate-stark-orbit-ccw origin-center"
              />
              <circle r="138" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.45" />
              <line x1="-295" y1="0" x2="-230" y2="0" stroke="currentColor" strokeWidth="1" />
              <line x1="230" y1="0" x2="295" y2="0" stroke="currentColor" strokeWidth="1" />
              <line x1="0" y1="-295" x2="0" y2="-230" stroke="currentColor" strokeWidth="1" />
              <line x1="0" y1="230" x2="0" y2="295" stroke="currentColor" strokeWidth="1" />
            </g>

            {/* Subtle Corner Framing Brackets */}
            <path d="M 32 68 L 32 32 L 68 32" stroke="currentColor" strokeWidth="1.2" />
            <path d="M 1168 68 L 1168 32 L 1132 32" stroke="currentColor" strokeWidth="1.2" />
            <path d="M 32 832 L 32 868 L 68 868" stroke="currentColor" strokeWidth="1.2" />
            <path d="M 1168 832 L 1168 868 L 1132 868" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </div>
      )}

      {/* Layer 3: Multi-Depth Termux Phosphor Rain Across Every Page & Section */}
      <TermuxMatrixCanvas
        variant="ambient"
        paused={matrixPaused}
        liteMode={liteMode}
        theme={theme}
        className="absolute inset-0 z-[3] h-full w-full"
      />
    </div>
  );
}
