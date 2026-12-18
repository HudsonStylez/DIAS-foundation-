import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { DEFAULT_TUITION_TIERS } from '../data/curriculum';

interface TuitionPricingBandProps {
  compact?: boolean;
  className?: string;
}

export function TuitionPricingBand({
  compact = false,
  className = '',
}: TuitionPricingBandProps) {
  const { siteSettings, navigate, user, resolvedUserEmail } = useStudy();

  const tiers =
    siteSettings.tuitionTiers && siteSettings.tuitionTiers.length > 0
      ? siteSettings.tuitionTiers
      : DEFAULT_TUITION_TIERS;

  const waNumber = (
    siteSettings.whatsappEscalationNumber || '2348127636057'
  ).replace(/[^\d]/g, '');

  const accountEmail = resolvedUserEmail || user?.email || '';

  return (
    <div className={`space-y-5 ${className}`}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>TRANSPARENT TUITION &amp; SPONSOR-BACKED ACCESS</span>
          </p>
          <h3 className="mt-1 font-serif-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#E8ECF3]">
            Affordable Foundation Plans &amp; Scholarships
          </h3>
        </div>
        <p className="max-w-md text-xs sm:text-sm text-slate-600 dark:text-[#9AA6B8] leading-relaxed">
          {siteSettings.pricingNote ||
            'Tuition includes full in-app CS101–CS106 study units, multi-device auto-continue sync, Knowledge Pack drills, and Security RSS. Sponsored scholarships open upon Gmail submission.'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {tiers.map((tier, idx) => {
          const isFeatured = idx === 1;
          const resolvedAction =
            tier.actionType ??
            (/whatsapp/i.test(tier.ctaLabel) || /grant/i.test(tier.id)
              ? 'whatsapp'
              : /email|mail/i.test(tier.ctaLabel)
              ? 'email'
              : /enquire|cohort/i.test(tier.ctaLabel)
              ? 'enquiries'
              : 'portal');
          const priceLabel = tier.priceLocal
            ? `${tier.priceUsd} (${tier.priceLocal})`
            : tier.priceUsd;
          const waText = encodeURIComponent(
            `Hello DIAS Support, I want to apply / confirm verification for "${tier.title}" (${priceLabel}).${
              accountEmail ? ` My Gmail: ${accountEmail}` : ''
            }`
          );
          const waHref = `https://wa.me/${waNumber}?text=${waText}`;
          const mailHref = `mailto:jadaistudios.offcll@gmail.com?subject=${encodeURIComponent(
            `DIAS Tuition Inquiry: ${tier.title}`
          )}&body=${encodeURIComponent(
            `Hello DIAS & Jadai Studios Team,\n\nI would like more information / enrolment verification for: ${tier.title} (${priceLabel}).\n${
              accountEmail ? `Gmail: ${accountEmail}\n` : ''
            }`
          )}`;

          return (
            <article
              key={tier.id}
              className={`rounded-2xl flex flex-col justify-between p-5 transition-transform duration-150 hover:-translate-y-0.5 ${
                isFeatured
                  ? 'glass-surface-elevated border-emerald-500/45 dark:border-[#00FF66]/40'
                  : 'glass-surface'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                      isFeatured
                        ? 'text-emerald-700 dark:text-[#00FF66]'
                        : 'text-cyan-700 dark:text-cyan-400'
                    }`}
                  >
                    {tier.badge || `PLAN 0${idx + 1}`}
                  </span>
                </div>

                <div>
                  <h4 className="font-display text-base sm:text-lg font-bold text-slate-950 dark:text-white">
                    {tier.title}
                  </h4>
                  <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                    <span className="font-serif-display text-2xl font-bold text-slate-950 dark:text-[#E8ECF3]">
                      {tier.priceUsd}
                    </span>
                    {tier.priceLocal && (
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        · {tier.priceLocal}
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-[11px] text-[#8A6D22] dark:text-[#C9A84C]">
                    {tier.cadence}
                  </p>
                </div>

                {!compact && (
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {tier.summary}
                  </p>
                )}

                <ul className="space-y-1.5 pt-1 text-xs text-slate-700 dark:text-slate-200">
                  {(tier.features ?? []).slice(0, compact ? 3 : 5).map((item, i) => (
                    <li key={`${tier.id}-h-${i}`} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-[#00FF66] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-200/80 dark:border-white/10">
                {resolvedAction === 'whatsapp' ? (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 dark:bg-[#00FF66] dark:hover:bg-[#10B981] px-3 text-xs font-semibold text-white dark:text-[#020503] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{tier.ctaLabel}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                ) : resolvedAction === 'email' ? (
                  <a
                    href={mailHref}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/20 bg-white/75 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 px-3 text-xs font-semibold text-slate-800 dark:text-white transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    <span>{tier.ctaLabel}</span>
                  </a>
                ) : resolvedAction === 'enquiries' ? (
                  <button
                    type="button"
                    onClick={() => navigate('enquiries')}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/12 hover:bg-cyan-500/20 px-3 text-xs font-semibold text-cyan-800 dark:text-cyan-300 transition-colors"
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate('portal')}
                    className={`inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition-colors ${
                      isFeatured
                        ? 'bg-emerald-600 hover:bg-emerald-500 dark:bg-[#00FF66] dark:hover:bg-[#10B981] text-white dark:text-[#020503]'
                        : 'bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950'
                    }`}
                  >
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                    <span>{tier.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
