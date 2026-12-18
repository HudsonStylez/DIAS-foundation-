import { ChevronDown, Compass } from 'lucide-react';
import { useState } from 'react';
import { FUTURE_SPECIALISATION_TRACKS } from '../data/curriculum';

export function EvaluatorsSection() {
  const [showPathways, setShowPathways] = useState(false);
  const [expandedTracks, setExpandedTracks] = useState<Record<string, boolean>>({});

  const publicTracks = FUTURE_SPECIALISATION_TRACKS.filter(
    (t) => t.id !== 'track-core-rubrics'
  );

  const toggleTrack = (id: string) => {
    setExpandedTracks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="evaluators" className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="glass-surface rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-semibold text-violet-700 dark:text-violet-300">
              02. Future Pathway Overview
            </p>
            <h2 className="font-display text-balance text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              Core Courses (CS201–CS208) &amp; Future Specialisations
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Post-foundation tracks remain planned future pathways subject to
              Jadai Studios availability confirmation after CS101–CS106.
            </p>
          </div>

          <button
            type="button"
            aria-expanded={showPathways}
            onClick={() => setShowPathways((prev) => !prev)}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-cyan-500/35 bg-cyan-500/10 hover:bg-cyan-500/20 px-4 text-xs font-semibold text-cyan-800 dark:text-cyan-300 shrink-0 self-start md:self-auto"
          >
            <span>
              {showPathways
                ? 'Hide Future Pathways'
                : `Explore Future Pathways (${publicTracks.length})`}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                showPathways ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {showPathways && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {publicTracks.map((track) => {
              const expanded = Boolean(expandedTracks[track.id]);
              return (
                <div
                  key={track.id}
                  className="glass-surface rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-violet-700 dark:text-violet-300">
                      <Compass className="h-3.5 w-3.5 shrink-0" />
                      <span>{track.codeRange}</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                      {track.title}
                    </h3>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300 ${
                        expanded ? '' : 'line-clamp-2'
                      }`}
                    >
                      {track.summary}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-200/80 dark:border-white/10">
                    {expanded && (
                      <p className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
                        Planned Future Pathway · Subject to Availability
                      </p>
                    )}
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => toggleTrack(track.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
                    >
                      <span>{expanded ? 'Show less' : 'Read more'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          expanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
