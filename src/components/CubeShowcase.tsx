import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  RotateCw,
} from 'lucide-react';
import { useEffect, useState } from 'react';

export interface CubeFaceItem {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  metric?: string;
  accent?: 'sky' | 'emerald' | 'cyan' | 'amber';
  imageUrl?: string;
  ctaLabel?: string;
  onCtaClick?: () => void;
}

interface CubeShowcaseProps {
  faces: CubeFaceItem[];
  autoRotateMs?: number;
  heightClass?: string;
  ariaLabel?: string;
  stepLabel?: string;
}

export function CubeShowcase({
  faces,
  autoRotateMs = 5200,
  heightClass = 'h-[310px] sm:h-[340px]',
  ariaLabel = 'Interactive rotating showcase',
  stepLabel = 'Pillar',
}: CubeShowcaseProps) {
  const normalizedFaces = faces.slice(0, 4);
  const faceCount = Math.max(1, normalizedFaces.length);

  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (activeIndex >= faceCount) {
      setActiveIndex(0);
    }
  }, [activeIndex, faceCount]);

  useEffect(() => {
    if (hovered || faceCount <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % faceCount);
    }, autoRotateMs);
    return () => window.clearInterval(timer);
  }, [hovered, faceCount, autoRotateMs]);

  const rotationDeg = -(activeIndex * 90);
  const translateZ = '155px';

  const nextFace = () => setActiveIndex((prev) => (prev + 1) % faceCount);
  const prevFace = () =>
    setActiveIndex((prev) => (prev - 1 + faceCount) % faceCount);

  return (
    <div
      aria-label={ariaLabel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="space-y-4"
    >
      <div className={`cube-scene relative w-full ${heightClass}`}>
        <div
          className="cube-stage"
          style={{
            transform: `translateZ(-${translateZ}) rotateY(${rotationDeg}deg)`,
          }}
        >
          {normalizedFaces.map((face, idx) => {
            const angle = idx * 90;
            const isFront = idx === activeIndex;
            const accentClass =
              face.accent === 'emerald'
                ? 'text-emerald-700 dark:text-emerald-400'
                : face.accent === 'amber'
                ? 'text-amber-700 dark:text-amber-400'
                : face.accent === 'cyan'
                ? 'text-cyan-700 dark:text-cyan-400'
                : 'text-sky-700 dark:text-sky-400';

            return (
              <div
                key={face.id}
                aria-hidden={!isFront}
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${translateZ})`,
                  pointerEvents: isFront ? 'auto' : 'none',
                }}
                className="cube-face glass-surface-elevated rounded-2xl overflow-hidden flex flex-col justify-between shadow-lg"
              >
                {face.imageUrl ? (
                  <>
                    <img
                      src={face.imageUrl}
                      alt={face.title}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/50 to-slate-950/20" />
                    <div className="relative z-10 mt-auto p-5 sm:p-6 text-white">
                      <p className="text-xs font-semibold text-cyan-300">
                        {face.eyebrow}
                      </p>
                      <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-white">
                        {face.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-200 line-clamp-3">
                        {face.summary}
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="p-5 sm:p-7 h-full flex flex-col justify-between bg-gradient-to-br from-white via-white to-sky-500/5 dark:from-slate-900/90 dark:via-slate-900/80 dark:to-sky-950/40">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className={`text-xs font-semibold ${accentClass}`}>
                          {face.eyebrow}
                        </p>
                        {face.metric && (
                          <span className="font-mono tabular-nums text-xs font-medium text-slate-500 dark:text-slate-400">
                            {face.metric}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
                        {face.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {face.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        <RotateCw className="h-3.5 w-3.5" />
                        <span>
                          {stepLabel} {idx + 1} of {faceCount}
                        </span>
                      </span>

                      {face.ctaLabel && face.onCtaClick && (
                        <button
                          type="button"
                          onClick={face.onCtaClick}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 dark:bg-sky-500 dark:hover:bg-sky-400 px-3.5 py-1.5 text-xs font-semibold text-white dark:text-slate-950 transition-colors"
                        >
                          <span>{face.ctaLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Cube Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {normalizedFaces.map((face, idx) => (
            <button
              key={face.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={idx === activeIndex}
              className={`min-h-[38px] rounded-lg border px-3 py-1 text-xs font-medium transition-colors ${
                idx === activeIndex
                  ? 'border-sky-500/60 bg-sky-500/15 text-sky-800 dark:text-sky-200'
                  : 'border-slate-200 dark:border-white/10 bg-white/80 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-white/10'
              }`}
            >
              {idx + 1}. {face.eyebrow}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={prevFace}
            aria-label="Rotate showcase previous"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/10"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={nextFace}
            aria-label="Rotate showcase next"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/10"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
