import { FolderCheck, X } from 'lucide-react';
import { useEffect } from 'react';
import { PROGRAMME_ASSET_INVENTORY } from '../data/curriculum';

interface AssetInventoryDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function AssetInventoryDrawer({
  open,
  onClose,
}: AssetInventoryDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="asset-inventory-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center bg-slate-950/60 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-surface-elevated w-full sm:max-w-3xl max-h-[88vh] rounded-t-3xl sm:rounded-2xl overflow-y-auto p-5 sm:p-7 shadow-2xl"
      >
        <div className="sm:hidden mx-auto mb-4 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700" />

        <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-4">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-700 dark:text-[#00FF66]">
              <FolderCheck className="h-3.5 w-3.5" />
              <span>DIAS Discovery &amp; Access Transparency</span>
            </p>
            <h3
              id="asset-inventory-title"
              className="mt-1 font-serif-display text-xl font-bold text-slate-950 dark:text-[#E8ECF3]"
            >
              DIAS Foundation Asset &amp; Access Inventory
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close asset inventory"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#9AA6B8]">
          DIAS Foundation provides foundational cybersecurity course materials
          (CS101–CS106) with community coordination routed through ETHQ Discord
          and WhatsApp. Protected study guides, private learning references, and
          personal learner records remain strictly restricted inside the Student
          Portal.
        </p>

        <div className="mt-5 divide-y divide-slate-200/80 dark:divide-white/10 rounded-xl border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5">
          {PROGRAMME_ASSET_INVENTORY.map((item) => (
            <div
              key={item.id}
              className="p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                    {item.asset}
                  </span>
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                  <span
                    className={`font-medium ${
                      item.accessLevel === 'Restricted'
                        ? 'text-amber-700 dark:text-amber-400'
                        : item.accessLevel === 'Student / Invited'
                        ? 'text-sky-700 dark:text-sky-400'
                        : 'text-emerald-700 dark:text-emerald-400'
                    }`}
                  >
                    {item.accessLevel}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  {item.purpose}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {item.availability}
                </p>
              </div>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 shrink-0">
                {item.location}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl bg-slate-900 dark:bg-white px-5 py-2 text-xs sm:text-sm font-semibold text-white dark:text-slate-950 hover:opacity-90"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
