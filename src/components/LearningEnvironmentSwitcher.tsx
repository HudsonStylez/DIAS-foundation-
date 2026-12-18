import {
  BookOpen,
  CalendarCheck2,
  LifeBuoy,
  Rss,
  Smartphone,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { PortalTabId } from '../types/programme';

interface LearningEnvironmentSwitcherProps {
  active?: PortalTabId;
}

export function LearningEnvironmentSwitcher({
  active,
}: LearningEnvironmentSwitcherProps) {
  const { portalTab, setPortalTab, knowledgeEntries, supportThread } = useStudy();

  const currentTab = active ?? portalTab;
  const phoneCount = knowledgeEntries.filter((k) => k.kind === 'phone').length;
  const packCount = knowledgeEntries.filter((k) => k.kind !== 'phone').length;
  const unreadSupport = Boolean(supportThread?.unreadByLearner);

  const tabs: {
    id: PortalTabId;
    label: string;
    icon: React.ReactNode;
    activeClass: string;
    badge?: boolean;
  }[] = [
    {
      id: 'overview',
      label: 'Study Planner & Syllabi',
      icon: <CalendarCheck2 className="h-3.5 w-3.5" />,
      activeClass: 'bg-cyan-600 text-white dark:bg-cyan-500 dark:text-slate-950',
    },
    {
      id: 'knowledge',
      label: `Lab Guides & Resources (${packCount})`,
      icon: <BookOpen className="h-3.5 w-3.5" />,
      activeClass:
        'bg-emerald-600 text-white dark:bg-[#00FF66] dark:text-[#020503]',
    },
    {
      id: 'phone',
      label: `Termux Workbench (${phoneCount})`,
      icon: <Smartphone className="h-3.5 w-3.5" />,
      activeClass: 'bg-[#C9A84C] text-slate-950',
    },
    {
      id: 'rss',
      label: 'Threat Advisory RSS',
      icon: <Rss className="h-3.5 w-3.5" />,
      activeClass: 'bg-sky-600 text-white dark:bg-sky-400 dark:text-slate-950',
    },
    {
      id: 'support',
      label: 'DIAS Support Desk',
      icon: <LifeBuoy className="h-3.5 w-3.5" />,
      activeClass: 'bg-violet-600 text-white dark:bg-violet-400 dark:text-slate-950',
      badge: unreadSupport,
    },
  ];

  return (
    <div className="mb-6 rounded-2xl border border-slate-200/80 dark:border-[#10B981]/25 bg-white/75 dark:bg-[#0A0F13]/85 p-3 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div>
        <p className="font-mono text-[11px] font-semibold text-cyan-700 dark:text-[#00FF66]">
          DIAS STUDENT LEARNING WORKBENCH
        </p>
        <p className="text-xs text-slate-600 dark:text-[#9AA6B8]">
          Navigate across syllabus checkpoints, protected lab guides, Termux setup manuals, live security advisories, and the DIAS Support Desk.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Student Portal sections">
        {tabs.map((t) => {
          const isActive = currentTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setPortalTab(t.id)}
              className={`relative inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition-colors ${
                isActive
                  ? t.activeClass
                  : 'border border-slate-200 dark:border-white/12 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/10'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
              {t.badge && (
                <span
                  aria-label="New notification"
                  className="ml-0.5 inline-block h-2 w-2 rounded-sm bg-rose-500"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
