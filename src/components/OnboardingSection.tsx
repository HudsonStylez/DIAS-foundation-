import {
  ArrowRight,
  Check,
  CheckSquare,
  ChevronDown,
  Copy,
  ExternalLink,
  FileText,
  Hash,
  Lock,
  Mail,
  MessageSquare,
  Phone,
  Radio,
  Square,
  UserCheck,
  Users,
} from 'lucide-react';
import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import {
  DISCORD_PUBLIC_CHANNELS,
  DISCORD_STUDENT_CHANNELS,
  ENROLMENT_STEPS,
  ONBOARDING_CHECKLIST_ITEMS,
} from '../data/curriculum';
import { isSafeExternalUrl } from '../lib/imageAutoscale';
import { TuitionPricingBand } from './TuitionPricingBand';
import { OnboardingProfile } from '../types/programme';

export function OnboardingSection() {
  const {
    theme,
    onboardingChecklist,
    toggleOnboardingCheck,
    allChecklistConfirmed,
    onboardingProfile,
    saveOnboardingProfile,
    resetOnboardingProfile,
    siteSettings,
    navigate,
  } = useStudy();

  const hasDiscordLink = isSafeExternalUrl(siteSettings.discordInviteUrl);
  const hasWhatsappLink = isSafeExternalUrl(siteSettings.whatsappInviteUrl);
  const hasEnrolmentForm = isSafeExternalUrl(siteSettings.enrolmentFormUrl);
  const validDiscordWidgetId = /^\d{17,22}$/.test(
    siteSettings.discordServerId.trim()
  )
    ? siteSettings.discordServerId.trim()
    : '';
  const canAccessInvites = allChecklistConfirmed && Boolean(onboardingProfile);

  const [category, setCategory] = useState<'all' | 'enquiries' | 'readiness' | 'community'>('all');
  const [handle, setHandle] = useState(onboardingProfile?.handle ?? '');
  const [device, setDevice] = useState<OnboardingProfile['device']>(
    onboardingProfile?.device ?? 'Android Phone'
  );
  const [startingCourse, setStartingCourse] = useState<
    OnboardingProfile['startingCourse']
  >(onboardingProfile?.startingCourse ?? 'CS101 — Computing, OS & Linux (Entry)');
  const [studyGoal, setStudyGoal] = useState(onboardingProfile?.studyGoal ?? '');
  const [honeypot, setHoneypot] = useState('');
  const [submitInquiry, setSubmitInquiry] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submittedCloud, setSubmittedCloud] = useState(false);
  const [formError, setFormError] = useState('');
  const [copied, setCopied] = useState(false);
  const [showEnrolmentSteps, setShowEnrolmentSteps] = useState(false);
  const [showDiscordDirectory, setShowDiscordDirectory] = useState(false);

  const confirmedCount = ONBOARDING_CHECKLIST_ITEMS.filter((item) =>
    Boolean(onboardingChecklist[item.id])
  ).length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!allChecklistConfirmed) {
      setFormError(
        'Please confirm all four readiness and authorised-practice items in Step 1 first.'
      );
      return;
    }
    const cleanHandle = handle.trim();
    if (cleanHandle.length < 2) {
      setFormError('Please enter a preferred name or handle (at least 2 characters).');
      return;
    }
    setFormError('');
    setSubmitting(true);
    try {
      await saveOnboardingProfile(
        {
          handle: cleanHandle,
          device,
          startingCourse,
          studyGoal: studyGoal.trim(),
        },
        submitInquiry,
        honeypot
      );
      setSubmittedCloud(submitInquiry);
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : 'Generated your local intro card, though enrolment team submission failed.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const generatedIntroText = onboardingProfile
    ? [
        `Hello DIAS Foundation — preparing to join the foundational cybersecurity track via ETHQ Discord.`,
        `Name / Handle: ${onboardingProfile.handle}`,
        `Primary Device: ${onboardingProfile.device}`,
        `Starting Focus: ${onboardingProfile.startingCourse}`,
        `Study Rhythm: Monday / Wednesday / Friday (Independent Async)`,
        `Authorised Practice Pledge: Confirmed (isolated local/sandbox labs only)`,
        onboardingProfile.studyGoal
          ? `Goal: ${onboardingProfile.studyGoal}`
          : null,
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  const handleCopyIntro = async () => {
    if (!generatedIntroText) return;
    try {
      await navigator.clipboard.writeText(generatedIntroText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="onboarding" className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
              04. 6-Step DIAS Enrolment &amp; ETHQ Community
            </p>
            <h2 className="mt-1.5 font-display text-balance text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Enrolment Process, Discord &amp; WhatsApp Group
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Enrolment is reviewed manually by the DIAS Enrolment Team—there is no
              automatic unlock and no fixed turnaround guarantee. Active learners
              maintain an informal participation record.
            </p>
          </div>

          {hasEnrolmentForm && (
            <a
              href={siteSettings.enrolmentFormUrl.trim()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-slate-950 transition-colors shrink-0 self-start md:self-auto"
            >
              <FileText className="h-4 w-4" />
              <span>Open Official Enrolment Form</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>

        {/* Category Navigation Bar */}
        <div
          role="tablist"
          aria-label="Filter Enquiries and Enrolment categories"
          className="glass-surface inline-flex flex-wrap items-center gap-1.5 rounded-xl p-1"
        >
          {(
            [
              { id: 'all', label: 'All Steps (3)' },
              { id: 'enquiries', label: '01 · Jadai Studios & 6-Step Guide' },
              { id: 'readiness', label: '02 · Readiness & Intro Card' },
              { id: 'community', label: '03 · ETHQ Discord & WhatsApp' },
            ] as const
          ).map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(tab.id)}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-cyan-600 text-white dark:bg-cyan-500 dark:text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Category 1: Jadai Studios Official Enquiries + Expandable 6-Step Roadmap */}
        {(category === 'all' || category === 'enquiries') && (
          <div className="space-y-6">
            <div className="glass-surface rounded-2xl p-6 border border-emerald-500/30 dark:border-[#00FF66]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-[#00FF66]">
                  JADAI STUDIOS · COURSE ENQUIRIES, AVAILABILITY &amp; ENROLMENT
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-950 dark:text-white">
                  Speak Directly with Jadai Studios
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#C9D3E0]">
                  Interested in joining the Foundation pathway or progressing to
                  the Core courses? Contact Jadai Studios for course
                  availability, pricing and enrolment guidance.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href="mailto:jadaistudios.offcll@gmail.com"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 dark:bg-[#00FF66] dark:hover:bg-[#10B981] px-4 text-xs font-semibold text-white dark:text-[#020503]"
                >
                  <Mail className="h-4 w-4" />
                  <span>jadaistudios.offcll@gmail.com</span>
                </a>
                <a
                  href="https://wa.me/2348127636057"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 px-4 text-xs font-semibold text-emerald-800 dark:text-[#00FF66]"
                >
                  <Phone className="h-4 w-4" />
                  <span>WhatsApp 08127636057</span>
                </a>
                <button
                  type="button"
                  onClick={() => navigate('portal')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 dark:border-white/20 px-4 text-xs font-semibold text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-white/10"
                >
                  <span>Student Portal</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="glass-surface rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="font-display text-base sm:text-lg font-bold text-slate-950 dark:text-white">
                    6-Step Enrolment &amp; Manual Approval Process
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Manual Review · Participation Record Track
                  </p>
                </div>
                <button
                  type="button"
                  aria-expanded={showEnrolmentSteps}
                  onClick={() => setShowEnrolmentSteps((prev) => !prev)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-cyan-500/35 bg-cyan-500/10 hover:bg-cyan-500/20 px-3.5 text-xs font-semibold text-cyan-800 dark:text-cyan-300"
                >
                  <span>
                    {showEnrolmentSteps
                      ? 'Hide 6-step roadmap'
                      : 'Explore 6-step enrolment guide'}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      showEnrolmentSteps ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
              {showEnrolmentSteps && (
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                  {ENROLMENT_STEPS.map((st) => (
                    <div
                      key={st.step}
                      className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/5 p-3.5"
                    >
                      <span className="font-mono text-xs font-bold text-cyan-700 dark:text-cyan-400">
                        Step 0{st.step}
                      </span>
                      <p className="mt-1 text-xs font-semibold text-slate-950 dark:text-white">
                        {st.title}
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                        {st.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Step 1: Readiness Checklist */}
          {(category === 'all' || category === 'readiness') && (
          <div className="lg:col-span-6 arch-surface rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                1. Readiness &amp; Authorised Practice Check
              </h3>
              <span className="font-mono tabular-nums text-xs font-medium text-cyan-700 dark:text-cyan-400">
                {confirmedCount} / {ONBOARDING_CHECKLIST_ITEMS.length}
              </span>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Confirm all four DIAS Foundation expectations before generating your
              introduction card and unlocking Discord/WhatsApp links.
            </p>

            <div className="mt-4 space-y-2.5">
              {ONBOARDING_CHECKLIST_ITEMS.map((item) => {
                const checked = Boolean(onboardingChecklist[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleOnboardingCheck(item.id)}
                    className={`flex min-h-[52px] w-full items-start gap-3 rounded-xl border p-3.5 text-left text-xs sm:text-sm leading-relaxed transition-colors ${
                      checked
                        ? 'border-emerald-500/35 bg-emerald-500/10 text-slate-900 dark:text-slate-100'
                        : 'border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/10'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <Square className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          )}

          {/* Step 2: Optional Intake Card + Private Enrolment Team Ping */}
          {(category === 'all' || category === 'readiness') && (
          <div className="lg:col-span-6 arch-surface rounded-2xl p-5 sm:p-6">
            {!onboardingProfile ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                    2. Prepare Intro &amp; Unlock Links
                  </h3>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {allChecklistConfirmed ? 'Ready' : 'Complete Step 1 first'}
                  </span>
                </div>

                {/* Anti-spam honeypot hidden cleanly */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="intake-website">Leave empty</label>
                  <input
                    id="intake-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div>
                  <label
                    htmlFor="intake-handle"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Preferred Display Name or Discord Handle
                  </label>
                  <input
                    id="intake-handle"
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder="e.g. Alex M. or @alexm"
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="intake-device"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Primary Study Device
                    </label>
                    <select
                      id="intake-device"
                      value={device}
                      onChange={(e) =>
                        setDevice(e.target.value as OnboardingProfile['device'])
                      }
                      className="min-h-[44px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-sm text-slate-900 dark:text-slate-100"
                    >
                      <option value="Android Phone">Android Phone (Termux)</option>
                      <option value="Desktop / Laptop">Desktop / Laptop</option>
                      <option value="Android + Desktop">Android + Desktop</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="intake-course"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Starting Point
                    </label>
                    <select
                      id="intake-course"
                      value={startingCourse}
                      onChange={(e) =>
                        setStartingCourse(
                          e.target.value as OnboardingProfile['startingCourse']
                        )
                      }
                      className="min-h-[44px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-sm text-slate-900 dark:text-slate-100"
                    >
                      <option value="CS101 — Computing, OS & Linux (Entry)">
                        CS101 — Computing, OS &amp; Linux (Entry)
                      </option>
                      <option value="CS101–CS106 Full Foundation Pathway">
                        CS101–CS106 Full Foundation Pathway
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="intake-goal"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Learning Goal (Optional)
                  </label>
                  <input
                    id="intake-goal"
                    type="text"
                    value={studyGoal}
                    onChange={(e) => setStudyGoal(e.target.value)}
                    placeholder="e.g. Master Linux basics and CS102 network security labs"
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={submitInquiry}
                    onChange={(e) => setSubmitInquiry(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded"
                  />
                  <span>
                    Also notify the DIAS Enrolment Review Team privately
                    alongside the official Google Form application (never shown
                    publicly).
                  </span>
                </label>

                {formError && (
                  <p
                    role="alert"
                    className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2.5 text-xs font-medium text-amber-900 dark:text-amber-200"
                  >
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-white dark:text-slate-950 transition-colors"
                >
                  <UserCheck className="h-4 w-4" />
                  <span>
                    {submitting
                      ? 'Preparing Card...'
                      : 'Unlock Invite Links & Generate Intro'}
                  </span>
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {submittedCloud
                        ? 'Submitted Privately to DIAS Enrolment Team · Ready for #welcome'
                        : 'Local Intro Ready · Submit the Google Form to complete review'}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                      Your Discord Introduction Card
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      resetOnboardingProfile();
                      setSubmittedCloud(false);
                    }}
                    className="min-h-[40px] rounded-lg border border-slate-200 dark:border-white/15 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-white/10"
                  >
                    Edit Details
                  </button>
                </div>

                <pre className="whitespace-pre-wrap rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-slate-900/80 p-4 font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                  {generatedIntroText}
                </pre>

                <button
                  type="button"
                  onClick={handleCopyIntro}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-white dark:text-slate-950 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Copied Introduction to Clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Introduction for Discord #welcome</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
          )}

          {/* Step 3: Discord Community + WhatsApp Updates Group */}
          {(category === 'all' || category === 'community') && (
          <div className="lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-8 arch-surface rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-display text-lg font-semibold text-slate-950 dark:text-white">
                    <MessageSquare className="h-5 w-5 text-cyan-600 dark:text-cyan-400 shrink-0" />
                    <span>ETHQ Discord Server (Main Classroom)</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    {siteSettings.discordMemberCount > 0 ? (
                      <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-cyan-700 dark:text-cyan-300">
                        <Users className="h-3.5 w-3.5" />
                        <span>
                          {siteSettings.discordMemberCount} Server Members
                        </span>
                      </span>
                    ) : (
                      <span className="text-slate-500 dark:text-slate-400">
                        Server count awaits live widget verification
                      </span>
                    )}
                    <span
                      className={`font-medium ${
                        !canAccessInvites
                          ? 'text-slate-500 dark:text-slate-400'
                          : hasDiscordLink
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {!canAccessInvites
                        ? 'Complete Steps 1 & 2 to unlock'
                        : siteSettings.discordInvitePendingVerify
                        ? 'Invite ready (expiry check pending)'
                        : 'Invite verified'}
                    </span>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {siteSettings.discordDescription}
                </p>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {siteSettings.discordCountNote}
                </p>

                {validDiscordWidgetId && (
                  <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-900">
                    <iframe
                      title="ETHQ Official Discord Server Widget"
                      src={`https://discord.com/widget?id=${validDiscordWidgetId}&theme=${
                        theme === 'light' ? 'light' : 'dark'
                      }`}
                      width="100%"
                      height="240"
                      sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
                    />
                  </div>
                )}

                {/* Collapsible 9 Public Channels & Student Channels Directory */}
                <div>
                  <button
                    type="button"
                    aria-expanded={showDiscordDirectory}
                    onClick={() => setShowDiscordDirectory((prev) => !prev)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 px-3.5 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:bg-slate-100 dark:hover:bg-white/10"
                  >
                    <span>
                      {showDiscordDirectory
                        ? 'Hide Discord channel directory'
                        : `Explore ETHQ Discord channels (${
                            DISCORD_PUBLIC_CHANNELS.length +
                            DISCORD_STUDENT_CHANNELS.length
                          })`}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        showDiscordDirectory ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {showDiscordDirectory && (
                    <div className="mt-4 space-y-4">
                      <div>
                        <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-2">
                          Public Channels (Visible Upon Joining Server)
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {DISCORD_PUBLIC_CHANNELS.map((ch) => (
                            <div
                              key={ch.name}
                              className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 p-2.5"
                            >
                              <div className="flex items-center gap-1 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                                <Hash className="h-3 w-3 shrink-0" />
                                <span>{ch.name.replace(/^#/, '')}</span>
                              </div>
                              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                                {ch.purpose}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/5 p-3.5 space-y-2">
                        <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                          Joining Instructions · Approved Student Channels (Manual Review Required)
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {DISCORD_STUDENT_CHANNELS.map((ch) => (
                            <div key={ch.name} className="text-[11px]">
                              <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                                {ch.name}
                              </span>
                              <p className="mt-0.5 text-slate-600 dark:text-slate-300 leading-snug">
                                {ch.purpose}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {!canAccessInvites ? (
                <div className="pt-3 border-t border-slate-200/80 dark:border-white/10 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    Confirm Step 1 &amp; Step 2 above to unlock the ETHQ Discord
                    invite link.
                  </span>
                </div>
              ) : hasDiscordLink ? (
                <div className="pt-3 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center gap-3">
                  <a
                    href={siteSettings.discordInviteUrl.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400 px-4 py-2 text-xs sm:text-sm font-semibold text-white dark:text-slate-950 transition-colors"
                  >
                    <span>Open ETHQ Discord Server</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  {hasEnrolmentForm && (
                    <a
                      href={siteSettings.enrolmentFormUrl.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 px-4 py-2 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-white/10"
                    >
                      <span>Complete Enrolment Form</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              ) : (
                <p className="pt-3 border-t border-slate-200/80 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400">
                  Discord invite link awaiting programme team update.
                </p>
              )}
            </div>

            {/* WhatsApp Updates Group Card */}
            <div className="lg:col-span-4 arch-surface rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-display text-lg font-semibold text-slate-950 dark:text-white">
                    <Radio className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>{siteSettings.whatsappTypeLabel || 'WhatsApp updates group'}</span>
                  </div>
                  <span
                    className={`text-xs font-medium ${
                      !canAccessInvites
                        ? 'text-slate-500 dark:text-slate-400'
                        : hasWhatsappLink
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-amber-700 dark:text-amber-400'
                    }`}
                  >
                    {!canAccessInvites
                      ? 'Complete Steps 1 & 2'
                      : hasWhatsappLink
                      ? 'Group link unlocked'
                      : 'Link awaiting confirmation'}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Official ETHQ WhatsApp updates group used exclusively for MWF
                  study reminders, weekly material drops, and important peer
                  community updates.
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  All full course guides, lab support, and 5-part submissions
                  remain inside the ETHQ Discord server rather than WhatsApp.
                </p>
              </div>

              {!canAccessInvites ? (
                <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-white/10 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    Complete Steps 1 &amp; 2 above to unlock the WhatsApp updates
                    group invite.
                  </span>
                </div>
              ) : hasWhatsappLink ? (
                <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-white/10">
                  <a
                    href={siteSettings.whatsappInviteUrl.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/12 hover:bg-emerald-500/20 px-4 py-2 text-xs sm:text-sm font-semibold text-emerald-900 dark:text-emerald-200 transition-colors"
                  >
                    <span>Join WhatsApp Updates Group</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              ) : (
                <p className="mt-4 pt-3 border-t border-slate-200/80 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400">
                  WhatsApp updates group link awaiting programme team update.
                </p>
              )}
            </div>
          </div>
          )}

          {/* Transparent Foundation Tuition & Sponsor Scholarships */}
          <div className="pt-8 border-t border-slate-200/80 dark:border-white/10">
            <TuitionPricingBand compact />
          </div>
        </div>
      </div>
    </section>
  );
}
