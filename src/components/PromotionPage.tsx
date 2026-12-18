import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Compass,
  Expand,
  Globe2,
  Quote,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import {
  DEFAULT_INTERNATIONAL_PARTNERS,
  FLIER_PILLARS,
  FOUNDER_MESSAGE_QUOTE,
  PROMOTION_FLIER_URL,
} from '../data/curriculum';
import { DiasLogoMark } from './DiasLogoMark';
import { TuitionPricingBand } from './TuitionPricingBand';

export function PromotionPage() {
  const { siteSettings, courses, navigate } = useStudy();
  const [zoomOpen, setZoomOpen] = useState(false);

  const partners =
    siteSettings.internationalPartners && siteSettings.internationalPartners.length > 0
      ? siteSettings.internationalPartners
      : DEFAULT_INTERNATIONAL_PARTNERS;

  const foundingBodies = partners.filter((p) => p.category === 'Founding Body');
  const corporateSponsors = partners.filter((p) => p.category !== 'Founding Body');
  const publishedCoursesCount = courses.filter((c) => c.publishState !== 'draft').length;

  return (
    <div className="py-10 sm:py-14 space-y-10">
      {/* Section 1: Flagship Flier & Core Value Bento */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="glass-surface rounded-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            {/* Full Uncropped Institutional Flier */}
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Enlarge official DIAS Foundation promotion flier"
                className="group relative block w-full overflow-hidden rounded-2xl border border-[#C9A84C]/35 bg-[#071426] p-2.5 shadow-xl transition-transform hover:scale-[1.01]"
              >
                <img
                  src={PROMOTION_FLIER_URL}
                  alt="Official DIAS Foundation Marketing and Promotion Flier — A Brighter Future Is Still Yours"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[540px] object-contain rounded-xl mx-auto"
                />
                <span className="mt-2 inline-flex items-center justify-center gap-1.5 w-full rounded-xl bg-white/8 py-2 text-[11px] font-mono font-semibold text-amber-200 group-hover:text-white transition-colors">
                  <Expand className="h-3.5 w-3.5" />
                  <span>Inspect Full Official Flier</span>
                </span>
              </button>
            </div>

            {/* Institutional Backing, Crest & Five Flier Commitments */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <DiasLogoMark variant="full" />
                <span className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-[#00FF66]">
                  CS101–CS106 · {publishedCoursesCount} Courses Online
                </span>
              </div>

              <div className="space-y-2.5">
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>MARKETING, PROMOTION &amp; GLOBAL CHARTER</span>
                </p>
                <h1 className="font-serif-display text-balance text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#E8ECF3]">
                  Rigorous. Practical. Affordable. For Every Achiever.
                </h1>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#9AA6B8]">
                  Douglas Institute for Advanced Studies (DIAS Foundation) is{' '}
                  <strong className="text-slate-950 dark:text-white">
                    founded in collaboration with international bodies
                  </strong>{' '}
                  and{' '}
                  <strong className="text-slate-950 dark:text-white">
                    sponsored by international companies
                  </strong>{' '}
                  so determined learners anywhere can master university-level systems
                  computing and cybersecurity without prohibitive tuition barriers.
                </p>
              </div>

              {/* 5 Flier Commitments Compact Bento Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {FLIER_PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-slate-200/80 dark:border-white/12 bg-white/65 dark:bg-white/5 p-3.5 space-y-1"
                  >
                    <p className="font-mono text-[10px] font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
                      0{idx + 1} · FLIER PILLAR
                    </p>
                    <h2 className="font-display text-xs sm:text-sm font-bold text-slate-950 dark:text-white">
                      {pillar.title}
                    </h2>
                    <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('portal')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 px-4 py-2 text-xs sm:text-sm font-semibold text-white dark:text-slate-950 transition-colors"
                >
                  <Compass className="h-4 w-4" />
                  <span>Sign In with Gmail &amp; Request Access</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('foundation')}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 px-4 py-2 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-[#00FF66] transition-colors"
                >
                  <span>Browse Curriculum</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="inline-flex min-h-[42px] items-center gap-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline underline-offset-4 px-2"
                >
                  <span>Meet the Founder</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: International Founding Bodies & Corporate Sponsors Bento */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
              <Globe2 className="h-3.5 w-3.5" />
              <span>INTERNATIONAL GOVERNANCE &amp; SPONSORSHIP</span>
            </p>
            <h2 className="mt-1 font-serif-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#E8ECF3]">
              Founded by International Bodies. Sponsored by Global Companies.
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-slate-600 dark:text-[#9AA6B8] leading-relaxed">
            Institutional standards and corporate infrastructure subsidies work together
            so every verified student learns in structured, distraction-free depth.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Founding Bodies Column */}
          <div className="lg:col-span-6 glass-surface rounded-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                  <Building2 className="h-3.5 w-3.5" />
                  <span>INTERNATIONAL FOUNDING BODIES</span>
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-white">
                  Cross-Border Academic &amp; Ethical Charter
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {siteSettings.internationalFoundingNote}
            </p>

            <div className="space-y-3 pt-1">
              {foundingBodies.map((slot) => (
                <div
                  key={slot.id}
                  className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/5 p-4 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-slate-950 dark:text-white">
                      {slot.name}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-cyan-700 dark:text-cyan-300">
                      {slot.region}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {slot.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Corporate Sponsors Column */}
          <div className="lg:col-span-6 glass-surface rounded-2xl p-6 space-y-4">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
                <Award className="h-3.5 w-3.5" />
                <span>INTERNATIONAL CORPORATE SPONSORS</span>
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-white">
                Affordability &amp; Infrastructure Backing
              </h3>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {siteSettings.internationalSponsorNote}
            </p>

            <div className="space-y-3 pt-1">
              {corporateSponsors.map((slot) => (
                <div
                  key={slot.id}
                  className="rounded-xl border border-[#C9A84C]/30 bg-amber-500/5 dark:bg-[#C9A84C]/8 p-4 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-slate-950 dark:text-white">
                      {slot.name}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
                      {slot.region}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {slot.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Founder Manifesto & Enrolment Flow Bento */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="arch-surface rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
              <Quote className="h-3.5 w-3.5" />
              <span>MESSAGE FROM THE FOUNDER · THEODORE DOUGLAS JR.</span>
            </p>
            <blockquote className="font-serif-display text-base sm:text-xl leading-relaxed text-slate-950 dark:text-[#E8ECF3] italic">
              “{FOUNDER_MESSAGE_QUOTE}”
            </blockquote>
            <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
              — Theodore Douglas, Founder · Douglas Institute for Advanced Studies
            </p>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/8 dark:bg-[#020503]/70 p-5 space-y-3">
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>VERIFIED LEARNER JOURNEY</span>
            </p>
            <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-200">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-[#00FF66] shrink-0 mt-0.5" />
                <span>Sign in with Google &amp; submit your verification request &amp; study reason.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-[#00FF66] shrink-0 mt-0.5" />
                <span>Message via WhatsApp anytime if verification has not updated yet.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-[#00FF66] shrink-0 mt-0.5" />
                <span>Unlock CS101–CS106 in-app modules &amp; cross-device auto-continue.</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => navigate('portal')}
              className="w-full inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 dark:bg-[#00FF66] dark:hover:bg-[#10B981] px-4 text-xs font-semibold text-white dark:text-[#020503]"
            >
              <span>Open Student Portal</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 4: Complete Sponsor-Subsidised Tuition & Scholarship Plans */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <TuitionPricingBand />
      </section>

      {/* Flier Lightbox Modal */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Official DIAS Foundation Marketing Flier"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative max-w-2xl w-full rounded-2xl border border-[#C9A84C]/40 bg-[#071426] p-3 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 pb-2.5">
              <span className="font-mono text-xs font-semibold text-[#C9A84C]">
                DIAS FOUNDATION · OFFICIAL INSTITUTIONAL FLIER
              </span>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close flier preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={PROMOTION_FLIER_URL}
              alt="Official DIAS Foundation Promotion Flier"
              referrerPolicy="no-referrer"
              className="w-full max-h-[82vh] object-contain rounded-xl mx-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
}
