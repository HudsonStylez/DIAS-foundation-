import { ArrowRight, ChevronDown, FileText, HelpCircle, Shield } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useStudy } from '../context/StudyContext';

export function PoliciesFaqPage() {
  const { faqs, policies, navigate } = useStudy();
  const [faqCategory, setFaqCategory] = useState<string>('all');
  const [openFaqId, setOpenFaqId] = useState<string>('');
  const [expandedPolicyIds, setExpandedPolicyIds] = useState<
    Record<string, boolean>
  >({});

  const faqCategories = useMemo(
    () => Array.from(new Set(faqs.map((f) => f.category).filter(Boolean))),
    [faqs]
  );

  const visibleFaqs = useMemo(() => {
    if (faqCategory === 'all') return faqs;
    return faqs.filter((f) => f.category === faqCategory);
  }, [faqs, faqCategory]);

  return (
    <div className="py-12 sm:py-16 space-y-12">
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass-surface rounded-2xl p-7 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold text-cyan-700 dark:text-[#00FF66]">
              DIAS Foundation Trust Centre &amp; Governance
            </p>
            <h1 className="mt-1.5 font-serif-display text-balance text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#E8ECF3]">
              Frequently Asked Questions &amp; Policies
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-[#9AA6B8] leading-relaxed">
              Verified governance for DIAS Foundation: independent MWF study,
              material boundaries, manual enrolment review, and data privacy.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('enquiries')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-slate-950 transition-colors self-start md:self-auto shrink-0"
          >
            <span>Go to Enquiries</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* FAQs Accordion Grouped by Category */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
            <h2 className="font-serif-display text-2xl font-bold tracking-tight text-slate-950 dark:text-[#E8ECF3]">
              Programme FAQ ({visibleFaqs.length})
            </h2>
          </div>

          {faqCategories.length > 1 && (
            <div
              role="tablist"
              aria-label="Filter FAQ by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-slate-900/70 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={faqCategory === 'all'}
                onClick={() => setFaqCategory('all')}
                className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                  faqCategory === 'all'
                    ? 'bg-cyan-600 text-white dark:bg-cyan-500 dark:text-slate-950'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                All ({faqs.length})
              </button>
              {faqCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={faqCategory === cat}
                  onClick={() => setFaqCategory(cat)}
                  className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                    faqCategory === cat
                      ? 'bg-cyan-600 text-white dark:bg-cyan-500 dark:text-slate-950'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {visibleFaqs.length === 0 ? (
          <div className="arch-surface rounded-2xl p-6 text-sm text-slate-500 dark:text-slate-400">
            No FAQ items are currently published in this category.
          </div>
        ) : (
          <div className="arch-surface rounded-2xl divide-y divide-slate-200/80 dark:divide-white/10">
            {visibleFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="flex min-h-[58px] w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left hover:bg-slate-100/60 dark:hover:bg-white/5 transition-colors"
                  >
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold text-cyan-700 dark:text-[#00FF66]">
                        {faq.category}
                      </span>
                      <span className="mt-0.5 block font-display text-sm sm:text-base font-semibold text-slate-950 dark:text-[#E8ECF3]">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-cyan-600 dark:text-[#00FF66]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 text-sm leading-relaxed text-slate-600 dark:text-[#9AA6B8] whitespace-pre-line">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Foundation Policies */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center gap-2 mb-5">
          <Shield className="h-5 w-5 text-emerald-600 dark:text-[#00FF66]" />
          <h2 className="font-serif-display text-2xl font-bold tracking-tight text-slate-950 dark:text-[#E8ECF3]">
            DIAS Foundation Trust &amp; Programme Policies ({policies.length})
          </h2>
        </div>

        {policies.length === 0 ? (
          <div className="arch-surface rounded-2xl p-6 text-sm text-slate-500 dark:text-slate-400">
            No policy documents are currently published.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {policies.map((pol) => {
              const expanded = Boolean(expandedPolicyIds[pol.id]);
              return (
                <article
                  key={pol.id}
                  className="arch-surface rounded-2xl p-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      <FileText className="h-3.5 w-3.5 shrink-0" />
                      <span>{pol.lastReviewed}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-slate-950 dark:text-white">
                      {pol.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
                      {pol.summary}
                    </p>
                    {expanded && (
                      <p className="mt-3 pt-3 border-t border-slate-200/70 dark:border-white/10 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300 whitespace-pre-line">
                        {pol.body}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() =>
                      setExpandedPolicyIds((prev) => ({
                        ...prev,
                        [pol.id]: !prev[pol.id],
                      }))
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline self-start"
                  >
                    <span>{expanded ? 'Show less' : 'Read full policy'}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        expanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
