import { ChevronLeft, ChevronRight, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { isSafeDisplayUrl } from '../lib/imageAutoscale';
import { FounderGalleryMode, MediaAssetItem } from '../types/programme';
import { CubeShowcase } from './CubeShowcase';

interface FounderGalleryProps {
  items: MediaAssetItem[];
  mode: FounderGalleryMode;
}

export function FounderGallery({ items, mode }: FounderGalleryProps) {
  const { isAdmin, navigate } = useStudy();
  const safeItems = items.filter((item) => isSafeDisplayUrl(item.dataOrUrl));
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (activeIndex >= safeItems.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, safeItems.length]);

  useEffect(() => {
    if (mode === 'cube' || hovered || safeItems.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeItems.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [mode, hovered, safeItems.length]);

  if (safeItems.length === 0) {
    return (
      <div className="glass-surface rounded-2xl p-8 flex flex-col items-center justify-center text-center min-h-[280px] border border-slate-200/80 dark:border-white/10">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 dark:border-white/15 bg-slate-100/90 dark:bg-white/5 text-slate-700 dark:text-slate-200">
          <User className="h-7 w-7 text-cyan-700 dark:text-cyan-400" />
        </div>
        <p className="mt-4 font-serif-display text-base font-bold text-slate-900 dark:text-white">
          Theodore Douglas Jr.
        </p>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 max-w-xs leading-relaxed">
          Official portraits of the Founder from the DIAS Institutional Archive
          will appear here.
        </p>
        {isAdmin && (
          <button
            type="button"
            onClick={() => navigate('admin')}
            className="mt-4 inline-flex min-h-[38px] items-center rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-3.5 text-xs font-semibold text-cyan-800 dark:text-cyan-300 hover:bg-cyan-500/20"
          >
            Manage Archive Portraits
          </button>
        )}
      </div>
    );
  }

  if (mode === 'cube') {
    return (
      <CubeShowcase
        heightClass="h-[300px] sm:h-[340px]"
        ariaLabel="Founder portraits showcase"
        stepLabel="Portrait"
        faces={safeItems.slice(0, 4).map((item, idx) => ({
          id: item.id,
          eyebrow: `Founder Portrait 0${idx + 1}`,
          title: item.label,
          summary: item.caption || 'Theodore Douglas Jr. · DIAS Foundation.',
          imageUrl: item.dataOrUrl,
        }))}
      />
    );
  }

  const next = () => setActiveIndex((prev) => (prev + 1) % safeItems.length);
  const prev = () =>
    setActiveIndex((prev) => (prev - 1 + safeItems.length) % safeItems.length);

  if (mode === 'fade') {
    const current = safeItems[activeIndex] ?? safeItems[0];
    const isPosterOrFlier = /flier|morning|WA0023|WA0097/i.test(
      `${current.id} ${current.dataOrUrl}`
    );
    return (
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="space-y-3"
      >
        <div className="relative h-[320px] sm:h-[360px] w-full overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/12 bg-slate-950 shadow-xl">
          {safeItems.map((item, idx) => {
            const posterItem = /flier|morning|WA0023|WA0097/i.test(
              `${item.id} ${item.dataOrUrl}`
            );
            return (
              <img
                key={item.id}
                src={item.dataOrUrl}
                alt={item.label}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
                  posterItem ? 'object-contain p-2 bg-[#071426]' : 'object-cover object-top'
                } ${idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
              />
            );
          })}
          <div
            className={`absolute inset-0 pointer-events-none ${
              isPosterOrFlier
                ? 'bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent'
                : 'bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent'
            }`}
          />
          <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-6 text-white">
            <p className="font-mono text-[11px] text-cyan-300">
              {activeIndex + 1} / {safeItems.length}
            </p>
            <h3 className="mt-0.5 font-display text-base sm:text-lg font-bold text-white">
              {current.label}
            </h3>
            {current.caption && (
              <p className="mt-1 text-xs text-slate-200 line-clamp-2">{current.caption}</p>
            )}
          </div>
        </div>

        <GalleryControls
          count={safeItems.length}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
          onPrev={prev}
          onNext={next}
        />
      </div>
    );
  }

  // Default: Cascading layered photo stack
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="space-y-3"
    >
      <div className="relative h-[320px] sm:h-[360px] w-full pr-6 sm:pr-10">
        {safeItems.map((item, idx) => {
          const offset = (idx - activeIndex + safeItems.length) % safeItems.length;
          const isFront = offset === 0;
          const isSecond = offset === 1;
          const isThird = offset === 2;
          const posterItem = /flier|morning|WA0023|WA0097/i.test(
            `${item.id} ${item.dataOrUrl}`
          );

          let layerClass =
            'opacity-0 scale-85 translate-x-12 pointer-events-none z-0';
          if (isFront) {
            layerClass =
              'opacity-100 scale-100 translate-x-0 rotate-0 z-30 shadow-2xl';
          } else if (isSecond) {
            layerClass =
              'opacity-80 scale-[0.94] translate-x-4 sm:translate-x-7 translate-y-2 rotate-2 z-20 cursor-pointer';
          } else if (isThird) {
            layerClass =
              'opacity-50 scale-[0.88] translate-x-8 sm:translate-x-12 translate-y-4 rotate-4 z-10 cursor-pointer';
          }

          return (
            <div
              key={item.id}
              onClick={() => !isFront && setActiveIndex(idx)}
              className={`absolute inset-y-0 left-0 right-6 sm:right-10 overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/15 bg-[#071426] transition-all duration-500 ease-out ${layerClass}`}
            >
              <img
                src={item.dataOrUrl}
                alt={item.label}
                referrerPolicy="no-referrer"
                className={`h-full w-full ${
                  posterItem ? 'object-contain pb-12 pt-2 px-2' : 'object-cover object-top'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/94 via-slate-950/25 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                <p className="font-mono text-[11px] text-cyan-300">
                  Founder Spotlight · {idx + 1} of {safeItems.length}
                </p>
                <h3 className="mt-0.5 font-display text-base sm:text-lg font-bold">
                  {item.label}
                </h3>
                {item.caption && (
                  <p className="mt-1 text-xs text-slate-200 line-clamp-2">
                    {item.caption}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <GalleryControls
        count={safeItems.length}
        activeIndex={activeIndex}
        onSelect={setActiveIndex}
        onPrev={prev}
        onNext={next}
      />
    </div>
  );
}

function GalleryControls({
  count,
  activeIndex,
  onSelect,
  onPrev,
  onNext,
}: {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  if (count <= 1) return null;

  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-1.5">
        {Array.from({ length: count }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => onSelect(idx)}
            aria-label={`View founder image ${idx + 1}`}
            className={`h-1.5 rounded-sm transition-all ${
              idx === activeIndex
                ? 'w-7 bg-sky-600 dark:bg-sky-400'
                : 'w-3 bg-slate-300 dark:bg-white/20 hover:bg-slate-400 dark:hover:bg-white/35'
            }`}
          />
        ))}
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous founder image"
          className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/10"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label="Next founder image"
          className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/10"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
