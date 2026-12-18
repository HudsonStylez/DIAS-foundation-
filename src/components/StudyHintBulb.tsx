import { ChevronRight, Lightbulb, Sparkles, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { STUDY_HINT_TIPS } from '../data/curriculum';

interface StudyHintBulbProps {
  category?: 'course' | 'terminal' | 'portal' | 'all';
  label?: string;
  onRunCommand?: (cmd: string) => void;
  className?: string;
}

export function StudyHintBulb({
  category = 'all',
  label = 'Study Hint',
  onRunCommand,
  className = '',
}: StudyHintBulbProps) {
  const { navigate } = useStudy();
  const [open, setOpen] = useState(false);

  const tips = useMemo(() => {
    if (category === 'all') return STUDY_HINT_TIPS;
    const filtered = STUDY_HINT_TIPS.filter((t) => t.category === category);
    return filtered.length > 0 ? filtered : STUDY_HINT_TIPS;
  }, [category]);

  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    if (open || tips.length <= 1) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'hidden') return;
      setTipIndex((prev) => (prev + 1) % tips.length);
    }, 9500);
    return () => window.clearInterval(timer);
  }, [open, tips.length]);

  const currentTip = tips[tipIndex % tips.length];
  if (!currentTip) return null;

  const handleNextTip = () => {
    setTipIndex((prev) => (prev + 1) % tips.length);
  };

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        title={`${currentTip.title}: ${currentTip.text}`}
        className="group inline-flex items-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/10 hover:bg-amber-500/20 px-2.5 py-1.5 text-[11px] font-medium text-amber-900 dark:text-amber-200 transition-colors"
      >
        <Lightbulb className="h-3.5 w-3.5 text-amber-500 dark:text-amber-300 animate-hint-bulb-cycle shrink-0" />
        <span className="font-mono font-semibold">{label}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Course and workbench hint"
          className="absolute right-0 top-10 z-50 w-72 sm:w-80 rounded-2xl glass-surface-elevated border border-amber-500/40 p-3.5 text-left shadow-xl"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              <Sparkles className="h-3 w-3" />
              <span>{currentTip.title}</span>
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close hint"
              className="rounded-md p-0.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
            {currentTip.text}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 dark:border-white/10 pt-2">
            {currentTip.command && onRunCommand ? (
              <button
                type="button"
                onClick={() => {
                  onRunCommand(currentTip.command!);
                  setOpen(false);
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 dark:bg-[#00FF66] dark:text-[#020503] px-2.5 py-1 font-mono text-[10px] font-bold text-white"
              >
                <span>Run: {currentTip.command}</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            ) : currentTip.targetPage ? (
              <button
                type="button"
                onClick={() => {
                  navigate(currentTip.targetPage!);
                  setOpen(false);
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 px-2.5 py-1 text-[10px] font-semibold text-white"
              >
                <span>Open Section</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            ) : (
              <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                Tip {(tipIndex % tips.length) + 1} / {tips.length}
              </span>
            )}

            <button
              type="button"
              onClick={handleNextTip}
              className="font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300 hover:underline"
            >
              Next Hint →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
