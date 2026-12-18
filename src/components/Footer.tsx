import { useRef, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { DiasLogoMark } from './DiasLogoMark';
import { JadaiStudiosMark } from './JadaiStudiosMark';

interface FooterProps {
  onOpenAdminTerminal: () => void;
}

export function Footer({ onOpenAdminTerminal }: FooterProps) {
  const { navigate } = useStudy();
  const [tapCount, setTapCount] = useState(0);
  const resetTimerRef = useRef<number | null>(null);

  const handleStudioEmblemClick = () => {
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
    }

    const nextCount = tapCount + 1;
    if (nextCount >= 5) {
      setTapCount(0);
      resetTimerRef.current = null;
      onOpenAdminTerminal();
      return;
    }

    setTapCount(nextCount);
    resetTimerRef.current = window.setTimeout(() => {
      setTapCount(0);
      resetTimerRef.current = null;
    }, 3000);
  };

  return (
    <footer className="border-t border-slate-200/80 dark:border-[#10B981]/20 py-10 mt-6 bg-white/58 dark:bg-[#05080F]/62 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="space-y-2.5 max-w-lg">
            <DiasLogoMark variant="full" />
            <p className="text-xs text-slate-600 dark:text-[#9AA6B8] leading-relaxed">
              Independent foundational cybersecurity study portal (CS101–CS106) running on a
              Monday, Wednesday, and Friday cadence. Founded in partnership with international
              bodies and sponsored by international companies for affordable global access.
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Course enquiries &amp; verification guidance: Jadai Studios (jadaistudios.offcll@gmail.com ·
              WhatsApp 08127636057)
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-4">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-4 sm:gap-5 text-xs font-medium text-slate-600 dark:text-[#9AA6B8]"
            >
              <button
                type="button"
                onClick={() => navigate('home')}
                className="hover:text-slate-950 dark:hover:text-[#00FF66] transition-colors"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => navigate('foundation')}
                className="hover:text-slate-950 dark:hover:text-[#00FF66] transition-colors"
              >
                Foundation (CS101–CS106)
              </button>
              <button
                type="button"
                onClick={() => navigate('promotion')}
                className="hover:text-slate-950 dark:hover:text-[#00FF66] transition-colors"
              >
                Promotion &amp; Partners
              </button>
              <button
                type="button"
                onClick={() => navigate('experience')}
                className="hover:text-slate-950 dark:hover:text-[#00FF66] transition-colors"
              >
                Learning Experience
              </button>
              <button
                type="button"
                onClick={() => navigate('discover')}
                className="hover:text-slate-950 dark:hover:text-[#00FF66] transition-colors"
              >
                Discover
              </button>
              <button
                type="button"
                onClick={() => navigate('enquiries')}
                className="hover:text-slate-950 dark:hover:text-[#00FF66] transition-colors"
              >
                Enquiries
              </button>
              <button
                type="button"
                onClick={() => navigate('portal')}
                className="hover:text-slate-950 dark:hover:text-[#00FF66] transition-colors"
              >
                Student Portal
              </button>
              <button
                type="button"
                onClick={() => navigate('about')}
                className="hover:text-slate-950 dark:hover:text-[#00FF66] transition-colors"
              >
                About &amp; Founder
              </button>
              <button
                type="button"
                onClick={() => navigate('policies')}
                className="hover:text-slate-950 dark:hover:text-[#00FF66] transition-colors"
              >
                FAQ &amp; Policies
              </button>
            </nav>
          </div>
        </div>

        <div className="aurora-divider" />

        {/* Uniquely Designed Jadai Studios Emblem & 5-Click Admin Terminal Gateway */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-slate-500 dark:text-[#9AA6B8]">
            DIAS Foundation · Independent Cybersecurity Learning Portal
          </p>

          <button
            type="button"
            onClick={handleStudioEmblemClick}
            aria-label="Jadai Studios web design emblem"
            className="group inline-flex items-center gap-3 rounded-2xl border border-[#C9A84C]/30 bg-white/60 dark:bg-[#0A0F13]/90 px-3.5 py-2 transition-all hover:border-[#C9A84C]/65 active:scale-[0.98] self-start sm:self-auto"
          >
            <JadaiStudiosMark variant="footer" />
            {tapCount > 0 && (
              <span
                aria-hidden="true"
                className="flex items-center gap-1 pl-1"
              >
                {[1, 2, 3, 4, 5].map((dot) => (
                  <span
                    key={dot}
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      dot <= tapCount
                        ? 'bg-[#00FF66]'
                        : 'bg-slate-300 dark:bg-white/20'
                    }`}
                  />
                ))}
              </span>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
