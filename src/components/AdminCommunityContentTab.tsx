import {
  Plus,
  Save,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { AUTHORIZED_ADMIN_EMAILS, useStudy } from '../context/StudyContext';
import { isSafeExternalUrl } from '../lib/imageAutoscale';
import { FaqItem, OnboardingInquiryRecord, PolicyItem } from '../types/programme';

export function AdminFaqsPoliciesTab({
  onFeedback,
}: {
  onFeedback: (msg: string, isError?: boolean) => void;
}) {
  const {
    faqs,
    upsertFaq,
    deleteFaq,
    policies,
    upsertPolicy,
    deletePolicy,
  } = useStudy();

  const [editingFaq, setEditingFaq] = useState<FaqItem | null>(null);
  const [editingPolicy, setEditingPolicy] = useState<PolicyItem | null>(null);
  const [confirmDeleteFaqId, setConfirmDeleteFaqId] = useState<string | null>(null);
  const [confirmDeletePolicyId, setConfirmDeletePolicyId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const saveFaq = async () => {
    if (!editingFaq || editingFaq.question.trim().length < 3 || editingFaq.answer.trim().length < 3) {
      onFeedback('FAQ question and answer must each be at least 3 characters.', true);
      return;
    }
    setSaving(true);
    try {
      await upsertFaq(editingFaq);
      setEditingFaq(null);
      onFeedback('Saved FAQ item to cloud.');
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Failed to save FAQ.', true);
    } finally {
      setSaving(false);
    }
  };

  const savePolicy = async () => {
    if (!editingPolicy || editingPolicy.title.trim().length < 2 || editingPolicy.body.trim().length < 5) {
      onFeedback('Policy title and body are required.', true);
      return;
    }
    setSaving(true);
    try {
      await upsertPolicy(editingPolicy);
      setEditingPolicy(null);
      onFeedback('Saved policy document to cloud.');
    } catch (err) {
      onFeedback(err instanceof Error ? err.message : 'Failed to save policy.', true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* FAQs CRUD */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
            Frequently Asked Questions ({faqs.length})
          </h3>
          <button
            type="button"
            onClick={() =>
              setEditingFaq({
                id: `faq-${Date.now()}`,
                question: '',
                answer: '',
                category: 'General',
                order: faqs.length + 1,
                updatedAt: '',
              })
            }
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-3.5 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" />
            <span>Add FAQ</span>
          </button>
        </div>

        {editingFaq && (
          <div className="arch-surface rounded-2xl p-5 space-y-3 border-cyan-500/40">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={editingFaq.category}
                onChange={(e) =>
                  setEditingFaq({ ...editingFaq, category: e.target.value })
                }
                placeholder="Category (e.g. Curriculum)"
                className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
              />
              <input
                type="text"
                value={editingFaq.question}
                onChange={(e) =>
                  setEditingFaq({ ...editingFaq, question: e.target.value })
                }
                placeholder="Question"
                className="sm:col-span-2 min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
              />
            </div>
            <textarea
              rows={3}
              value={editingFaq.answer}
              onChange={(e) =>
                setEditingFaq({ ...editingFaq, answer: e.target.value })
              }
              placeholder="Verified answer"
              className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-3 text-xs"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingFaq(null)}
                className="min-h-[38px] rounded-lg border border-slate-300 dark:border-white/15 px-3 text-xs"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={saveFaq}
                className="min-h-[38px] rounded-lg bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
              >
                Save FAQ
              </button>
            </div>
          </div>
        )}

        <div className="arch-surface rounded-2xl divide-y divide-slate-200/80 dark:divide-white/10">
          {faqs.map((faq) => (
            <div key={faq.id} className="p-4 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
                    {faq.category}
                  </span>
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">
                    {faq.question}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {faq.answer}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditingFaq(faq)}
                    className="min-h-[36px] rounded-lg border border-slate-300 dark:border-white/15 px-3 text-xs font-medium"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteFaqId(faq.id)}
                    aria-label="Delete FAQ"
                    className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-rose-500/30 text-rose-600 dark:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              {confirmDeleteFaqId === faq.id && (
                <div className="rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-2 flex items-center justify-between gap-2 text-xs">
                  <span className="text-rose-800 dark:text-rose-200 font-medium">
                    Delete this FAQ item?
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteFaqId(null)}
                      className="rounded border border-slate-300 dark:border-white/20 px-2.5 py-1"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        setConfirmDeleteFaqId(null);
                        await deleteFaq(faq.id);
                        onFeedback('Deleted FAQ.');
                      }}
                      className="rounded bg-rose-600 px-2.5 py-1 font-semibold text-white"
                    >
                      Confirm Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Policies CRUD */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
            Programme Policies ({policies.length})
          </h3>
          <button
            type="button"
            onClick={() =>
              setEditingPolicy({
                id: `policy-${Date.now()}`,
                title: '',
                summary: '',
                body: '',
                lastReviewed: new Date().toLocaleDateString(),
                order: policies.length + 1,
                updatedAt: '',
              })
            }
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" />
            <span>Add Policy</span>
          </button>
        </div>

        {editingPolicy && (
          <div className="arch-surface rounded-2xl p-5 space-y-3 border-emerald-500/40">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={editingPolicy.title}
                onChange={(e) =>
                  setEditingPolicy({ ...editingPolicy, title: e.target.value })
                }
                placeholder="Policy title"
                className="sm:col-span-2 min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
              />
              <input
                type="text"
                value={editingPolicy.lastReviewed}
                onChange={(e) =>
                  setEditingPolicy({
                    ...editingPolicy,
                    lastReviewed: e.target.value,
                  })
                }
                placeholder="Review label"
                className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
              />
            </div>
            <input
              type="text"
              value={editingPolicy.summary}
              onChange={(e) =>
                setEditingPolicy({ ...editingPolicy, summary: e.target.value })
              }
              placeholder="Concise summary"
              className="min-h-[40px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
            />
            <textarea
              rows={3}
              value={editingPolicy.body}
              onChange={(e) =>
                setEditingPolicy({ ...editingPolicy, body: e.target.value })
              }
              placeholder="Full policy details"
              className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-3 text-xs"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingPolicy(null)}
                className="min-h-[38px] rounded-lg border border-slate-300 dark:border-white/15 px-3 text-xs"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={savePolicy}
                className="min-h-[38px] rounded-lg bg-emerald-600 hover:bg-emerald-500 px-4 text-xs font-semibold text-white"
              >
                Save Policy
              </button>
            </div>
          </div>
        )}

        <div className="arch-surface rounded-2xl divide-y divide-slate-200/80 dark:divide-white/10">
          {policies.map((pol) => (
            <div key={pol.id} className="p-4 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                    {pol.lastReviewed}
                  </span>
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">
                    {pol.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {pol.summary}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditingPolicy(pol)}
                    className="min-h-[36px] rounded-lg border border-slate-300 dark:border-white/15 px-3 text-xs font-medium"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeletePolicyId(pol.id)}
                    aria-label="Delete policy"
                    className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-rose-500/30 text-rose-600 dark:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              {confirmDeletePolicyId === pol.id && (
                <div className="rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-2 flex items-center justify-between gap-2 text-xs">
                  <span className="text-rose-800 dark:text-rose-200 font-medium">
                    Delete policy &ldquo;{pol.title}&rdquo;?
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmDeletePolicyId(null)}
                      className="rounded border border-slate-300 dark:border-white/20 px-2.5 py-1"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        setConfirmDeletePolicyId(null);
                        await deletePolicy(pol.id);
                        onFeedback('Deleted policy.');
                      }}
                      className="rounded bg-rose-600 px-2.5 py-1 font-semibold text-white"
                    >
                      Confirm Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AdminCommunityInquiriesTab({
  onFeedback,
}: {
  onFeedback: (msg: string, isError?: boolean) => void;
}) {
  const {
    user,
    siteSettings,
    saveSiteSettings,
    inquiries,
    updateInquiryStatus,
    deleteInquiry,
  } = useStudy();

  const [enrolmentFormUrl, setEnrolmentFormUrl] = useState(
    siteSettings.enrolmentFormUrl
  );
  const [discordInviteUrl, setDiscordInviteUrl] = useState(
    siteSettings.discordInviteUrl
  );
  const [discordInvitePendingVerify, setDiscordInvitePendingVerify] = useState(
    siteSettings.discordInvitePendingVerify
  );
  const [discordServerId, setDiscordServerId] = useState(
    siteSettings.discordServerId
  );
  const [discordMemberCount, setDiscordMemberCount] = useState(
    siteSettings.discordMemberCount
  );
  const [discordCountNote, setDiscordCountNote] = useState(
    siteSettings.discordCountNote
  );
  const [discordDescription, setDiscordDescription] = useState(
    siteSettings.discordDescription
  );
  const [whatsappInviteUrl, setWhatsappInviteUrl] = useState(
    siteSettings.whatsappInviteUrl
  );
  const [whatsappTypeLabel, setWhatsappTypeLabel] = useState(
    siteSettings.whatsappTypeLabel
  );
  const [confirmDeleteInquiryId, setConfirmDeleteInquiryId] = useState<string | null>(
    null
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setEnrolmentFormUrl(siteSettings.enrolmentFormUrl);
    setDiscordInviteUrl(siteSettings.discordInviteUrl);
    setDiscordInvitePendingVerify(siteSettings.discordInvitePendingVerify);
    setDiscordServerId(siteSettings.discordServerId);
    setDiscordMemberCount(siteSettings.discordMemberCount);
    setDiscordCountNote(siteSettings.discordCountNote);
    setDiscordDescription(siteSettings.discordDescription);
    setWhatsappInviteUrl(siteSettings.whatsappInviteUrl);
    setWhatsappTypeLabel(siteSettings.whatsappTypeLabel);
  }, [
    siteSettings.updatedAt,
    siteSettings.enrolmentFormUrl,
    siteSettings.discordInviteUrl,
    siteSettings.discordInvitePendingVerify,
    siteSettings.discordServerId,
    siteSettings.discordMemberCount,
    siteSettings.discordCountNote,
    siteSettings.discordDescription,
    siteSettings.whatsappInviteUrl,
    siteSettings.whatsappTypeLabel,
  ]);

  const saveCommunitySettings = async () => {
    const cleanFormUrl = enrolmentFormUrl.trim();
    const cleanDiscordUrl = discordInviteUrl.trim();
    const cleanWaUrl = whatsappInviteUrl.trim();
    const cleanServerId = discordServerId.trim();

    if (cleanFormUrl && !isSafeExternalUrl(cleanFormUrl)) {
      onFeedback('Enrolment Google Form URL must begin with https:// or http://.', true);
      return;
    }
    if (cleanDiscordUrl && !isSafeExternalUrl(cleanDiscordUrl)) {
      onFeedback('Discord invite URL must begin with https:// or http://.', true);
      return;
    }
    if (cleanWaUrl && !isSafeExternalUrl(cleanWaUrl)) {
      onFeedback('WhatsApp invite URL must begin with https:// or http://.', true);
      return;
    }
    if (cleanServerId && !/^\d{17,22}$/.test(cleanServerId)) {
      onFeedback(
        'Discord Server ID must be the 17–22 digit numeric guild ID (or leave empty to use the fallback community card).',
        true
      );
      return;
    }

    setSaving(true);
    try {
      await saveSiteSettings({
        enrolmentFormUrl: cleanFormUrl,
        discordInviteUrl: cleanDiscordUrl,
        discordInvitePendingVerify,
        discordServerId: cleanServerId,
        discordMemberCount: Math.max(0, Number(discordMemberCount) || 0),
        discordCountNote: discordCountNote.trim(),
        discordDescription: discordDescription.trim(),
        whatsappInviteUrl: cleanWaUrl,
        whatsappTypeLabel: whatsappTypeLabel.trim() || 'WhatsApp updates group',
      });
      onFeedback('Updated Enrolment, Discord & WhatsApp settings live.');
    } catch (err) {
      onFeedback(
        err instanceof Error ? err.message : 'Failed to save community settings.',
        true
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Discord, WhatsApp & Enrolment Form Integration */}
      <div className="arch-surface rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              Enrolment Form, Discord &amp; WhatsApp Settings
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Manage official invite URLs, expiry verification flags, member counts, and live Discord widget Server ID.
            </p>
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={saveCommunitySettings}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{saving ? 'Saving...' : 'Save Community Settings'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium mb-1">
              Official Enrolment Google Form URL
            </label>
            <input
              type="url"
              value={enrolmentFormUrl}
              onChange={(e) => setEnrolmentFormUrl(e.target.value)}
              placeholder="https://forms.gle/..."
              className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">
              Approved Discord Invite URL
            </label>
            <input
              type="url"
              value={discordInviteUrl}
              onChange={(e) => setDiscordInviteUrl(e.target.value)}
              placeholder="https://discord.gg/..."
              className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
            />
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-xs font-medium cursor-pointer">
          <input
            type="checkbox"
            checked={discordInvitePendingVerify}
            onChange={(e) => setDiscordInvitePendingVerify(e.target.checked)}
            className="h-4 w-4 rounded"
          />
          <span>
            Flag Discord invite URL as &ldquo;Pending Expiry / Permanent Link Verification&rdquo;
          </span>
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium mb-1">
              Official Discord Server ID (Widget)
            </label>
            <input
              type="text"
              value={discordServerId}
              onChange={(e) => setDiscordServerId(e.target.value)}
              placeholder="17–22 digit guild ID"
              className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">
              Verified Discord Member Count (0 = hidden)
            </label>
            <input
              type="number"
              min={0}
              value={discordMemberCount}
              onChange={(e) => setDiscordMemberCount(Number(e.target.value) || 0)}
              className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">
              WhatsApp Group Label
            </label>
            <input
              type="text"
              value={whatsappTypeLabel}
              onChange={(e) => setWhatsappTypeLabel(e.target.value)}
              placeholder="WhatsApp updates group"
              className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium mb-1">
              WhatsApp Updates Group Invite URL
            </label>
            <input
              type="url"
              value={whatsappInviteUrl}
              onChange={(e) => setWhatsappInviteUrl(e.target.value)}
              placeholder="https://chat.whatsapp.com/..."
              className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">
              Discord Community Description
            </label>
            <input
              type="text"
              value={discordDescription}
              onChange={(e) => setDiscordDescription(e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium mb-1">
            Discord Member Count Distinction Note (Community Members vs Enrolled Students)
          </label>
          <input
            type="text"
            value={discordCountNote}
            onChange={(e) => setDiscordCountNote(e.target.value)}
            className="min-h-[42px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
          />
        </div>
      </div>

      {/* Private Admin-Only Onboarding Inquiries */}
      <div className="arch-surface rounded-2xl p-5 sm:p-6 space-y-4">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
            Submitted Onboarding Inquiries ({inquiries.length})
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Strictly visible to verified administrators only. Never exposed on public pages.
          </p>
        </div>

        {inquiries.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            No learner onboarding submissions recorded in cloud storage yet.
          </p>
        ) : (
          <div className="divide-y divide-slate-200/80 dark:divide-white/10 rounded-xl border border-slate-200 dark:border-white/10">
            {inquiries.map((inq) => (
              <div key={inq.id} className="p-4 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-slate-950 dark:text-white">
                        {inq.handle}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="text-cyan-700 dark:text-cyan-400">
                        {inq.device}
                      </span>
                      <span className="text-slate-400">·</span>
                      <span className="font-mono">{inq.startingCourse}</span>
                    </div>
                    {inq.studyGoal && (
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {inq.studyGoal}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={inq.status}
                      onChange={async (e) => {
                        await updateInquiryStatus(
                          inq.id,
                          e.target.value as OnboardingInquiryRecord['status']
                        );
                        onFeedback(`Marked inquiry as ${e.target.value}.`);
                      }}
                      className="min-h-[36px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs"
                    >
                      <option value="pending_review">Pending Review</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="archived">Archived</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteInquiryId(inq.id)}
                      aria-label="Delete inquiry"
                      className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-rose-500/30 text-rose-600 dark:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                {confirmDeleteInquiryId === inq.id && (
                  <div className="rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-2 flex items-center justify-between gap-2 text-xs">
                    <span className="text-rose-800 dark:text-rose-200 font-medium">
                      Delete onboarding inquiry from {inq.handle}?
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteInquiryId(null)}
                        className="rounded border border-slate-300 dark:border-white/20 px-2.5 py-1"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          setConfirmDeleteInquiryId(null);
                          await deleteInquiry(inq.id);
                          onFeedback('Deleted onboarding inquiry.');
                        }}
                        className="rounded bg-rose-600 px-2.5 py-1 font-semibold text-white"
                      >
                        Confirm Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Locked Dual-Administrator Allowlist */}
      <div className="arch-surface rounded-2xl p-5 sm:p-6 space-y-3 border-emerald-500/25">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-[#00FF66]" />
          <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
            Locked Dual-Administrator Access ({AUTHORIZED_ADMIN_EMAILS.length})
          </h3>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Firestore Security Rules enforce exclusive administrative access for only
          these two verified Google accounts. Arbitrary UID delegation is disabled.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {AUTHORIZED_ADMIN_EMAILS.map((email) => {
            const isCurrent = user?.email?.toLowerCase() === email;
            return (
              <div
                key={email}
                className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs ${
                  isCurrent
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-900 dark:text-[#00FF66]'
                    : 'border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="font-mono font-semibold truncate">{email}</span>
                <span className="shrink-0 text-[11px] font-medium">
                  {isCurrent ? 'Active Session' : 'Authorised'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
