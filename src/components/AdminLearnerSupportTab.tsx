import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import {
  CheckCircle2,
  Clock,
  LifeBuoy,
  MessageSquare,
  Save,
  Search,
  Send,
  ShieldCheck,
  UserCog,
} from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { db } from '../lib/firebase';
import { SupportMessage } from '../types/programme';

const FOUNDATION_CODES = ['CS101', 'CS102', 'CS103', 'CS104', 'CS105', 'CS106'];

export function AdminLearnerSupportTab({
  onFeedback,
}: {
  onFeedback: (msg: string, isError?: boolean) => void;
}) {
  const {
    allLearnerProfiles,
    allSupportThreads,
    adminUpdateLearnerApproval,
    adminUpdateLearnerProfile,
    adminSendSupportReply,
  } = useStudy();

  const [filterMode, setFilterMode] = useState<'all' | 'pending' | 'approved'>(
    'all'
  );
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUid, setSelectedUid] = useState<string>(
    allLearnerProfiles[0]?.uid ?? ''
  );

  // Editable learner approval state
  const [approved, setApproved] = useState(false);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [approvedCourses, setApprovedCourses] = useState<string[]>([]);
  const [supportStatusNote, setSupportStatusNote] = useState('');
  const [savingApproval, setSavingApproval] = useState(false);

  // Editable learner profile metadata state
  const [editHandle, setEditHandle] = useState('');
  const [editDevice, setEditDevice] = useState('');
  const [editStartingCourse, setEditStartingCourse] = useState('');
  const [editStudyGoal, setEditStudyGoal] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  // Selected support thread live messages
  const [threadMessages, setThreadMessages] = useState<SupportMessage[]>([]);
  const [replyBody, setReplyBody] = useState('');
  const [replyCategory, setReplyCategory] = useState<
    'message' | 'system_update' | 'notification'
  >('message');
  const [sendingReply, setSendingReply] = useState(false);

  useEffect(() => {
    if (!selectedUid && allLearnerProfiles[0]) {
      setSelectedUid(allLearnerProfiles[0].uid);
    }
  }, [allLearnerProfiles, selectedUid]);

  const selectedProfile = useMemo(
    () => allLearnerProfiles.find((p) => p.uid === selectedUid) ?? null,
    [allLearnerProfiles, selectedUid]
  );

  const selectedThread = useMemo(
    () => allSupportThreads.find((t) => t.uid === selectedUid) ?? null,
    [allSupportThreads, selectedUid]
  );

  useEffect(() => {
    if (!selectedProfile) return;
    setApproved(selectedProfile.approved);
    setPaymentConfirmed(selectedProfile.paymentConfirmed);
    setApprovedCourses(selectedProfile.approvedCourses ?? []);
    setSupportStatusNote(selectedProfile.supportStatusNote ?? '');
    setEditHandle(selectedProfile.handle ?? '');
    setEditDevice(selectedProfile.device ?? '');
    setEditStartingCourse(selectedProfile.startingCourse ?? '');
    setEditStudyGoal(selectedProfile.studyGoal ?? '');
  }, [selectedProfile]);

  useEffect(() => {
    if (!selectedUid) {
      setThreadMessages([]);
      return;
    }
    const q = query(
      collection(db, 'support_threads', selectedUid, 'messages'),
      orderBy('createdAt', 'asc')
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        const msgs = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<SupportMessage, 'id'>),
        }));
        setThreadMessages(msgs);
      },
      () => {
        setThreadMessages([]);
      }
    );
    return () => unsub();
  }, [selectedUid]);

  const filteredLearners = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return allLearnerProfiles.filter((p) => {
      const unlocked = p.approved && p.paymentConfirmed;
      if (filterMode === 'pending' && unlocked) return false;
      if (filterMode === 'approved' && !unlocked) return false;
      if (!q) return true;
      return (
        p.email.toLowerCase().includes(q) ||
        p.handle.toLowerCase().includes(q) ||
        p.displayName.toLowerCase().includes(q)
      );
    });
  }, [allLearnerProfiles, filterMode, searchTerm]);

  const handleSaveApproval = async () => {
    if (!selectedProfile) return;
    setSavingApproval(true);
    try {
      await adminUpdateLearnerApproval(selectedProfile.uid, {
        approved,
        paymentConfirmed,
        approvedCourses,
        supportStatusNote,
      });
      onFeedback(
        `Updated portal access for ${selectedProfile.handle} and notified via DIAS Support Team.`
      );
    } catch (err) {
      onFeedback(
        err instanceof Error ? err.message : 'Failed to update learner access.',
        true
      );
    } finally {
      setSavingApproval(false);
    }
  };

  const handleQuickUnlockAll = async () => {
    if (!selectedProfile) return;
    const defaultNote =
      supportStatusNote.trim() ||
      'Verified by DIAS Support Team. All foundational courses (CS101–CS106), Knowledge Pack, and Security RSS are unlocked in-app across your devices.';
    setApproved(true);
    setPaymentConfirmed(true);
    setApprovedCourses(FOUNDATION_CODES);
    setSupportStatusNote(defaultNote);
    setSavingApproval(true);
    try {
      await adminUpdateLearnerApproval(selectedProfile.uid, {
        approved: true,
        paymentConfirmed: true,
        approvedCourses: FOUNDATION_CODES,
        supportStatusNote: defaultNote,
      });
      onFeedback(
        `Verified ${selectedProfile.email} and unlocked CS101–CS106 + RSS in-app.`
      );
    } catch (err) {
      onFeedback(
        err instanceof Error ? err.message : 'Quick verification failed.',
        true
      );
    } finally {
      setSavingApproval(false);
    }
  };

  const handleSaveProfileDetails = async () => {
    if (!selectedProfile) return;
    setSavingProfile(true);
    try {
      await adminUpdateLearnerProfile(selectedProfile.uid, {
        handle: editHandle.trim() || selectedProfile.handle,
        device: editDevice.trim() || selectedProfile.device,
        startingCourse: editStartingCourse.trim() || selectedProfile.startingCourse,
        studyGoal: editStudyGoal.trim(),
      });
      onFeedback(
        `Saved updated learner profile details for ${editHandle.trim() || selectedProfile.email}.`
      );
    } catch (err) {
      onFeedback(
        err instanceof Error ? err.message : 'Failed to update learner profile.',
        true
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUid || !replyBody.trim()) return;
    setSendingReply(true);
    try {
      await adminSendSupportReply(selectedUid, replyBody, replyCategory);
      setReplyBody('');
      onFeedback('Sent message strictly under DIAS Support Team identity.');
    } catch (err) {
      onFeedback(
        err instanceof Error ? err.message : 'Failed to send support reply.',
        true
      );
    } finally {
      setSendingReply(false);
    }
  };

  const toggleCourse = (code: string) => {
    setApprovedCourses((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Left Learner List */}
      <div className="lg:col-span-4 arch-surface rounded-2xl p-4 space-y-3">
        <div>
          <h2 className="font-display text-sm font-bold text-slate-950 dark:text-white">
            Registered Learners ({allLearnerProfiles.length})
          </h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Confirm payment &amp; approval, then message learners anonymously as
            DIAS Support Team.
          </p>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by handle or Gmail..."
            className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 pl-8 pr-2 text-xs"
          />
        </div>

        <div className="grid grid-cols-3 gap-1 text-[11px] font-semibold">
          {(['all', 'pending', 'approved'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setFilterMode(m)}
              className={`min-h-[32px] rounded-lg border capitalize ${
                filterMode === m
                  ? 'border-cyan-500 bg-cyan-500/15 text-cyan-800 dark:text-cyan-300'
                  : 'border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="space-y-1.5 max-h-[460px] overflow-y-auto pr-1">
          {filteredLearners.length === 0 ? (
            <p className="text-xs text-slate-500 py-4 text-center">
              No learner profiles match this filter yet.
            </p>
          ) : (
            filteredLearners.map((p) => {
              const active = p.uid === selectedUid;
              const unlocked = p.approved && p.paymentConfirmed;
              const thread = allSupportThreads.find((t) => t.uid === p.uid);
              return (
                <button
                  key={p.uid}
                  type="button"
                  onClick={() => setSelectedUid(p.uid)}
                  className={`w-full rounded-xl border p-3 text-left text-xs transition-colors ${
                    active
                      ? 'border-cyan-500 bg-cyan-500/12'
                      : 'border-slate-200 dark:border-white/10 hover:bg-white dark:hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-950 dark:text-white truncate">
                      {p.handle}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      {thread?.unreadBySupport && (
                        <span className="inline-block h-2 w-2 rounded-sm bg-rose-500" />
                      )}
                      {unlocked ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-[#00FF66]" />
                      ) : (
                        <Clock className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                      )}
                    </div>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {p.email}
                  </p>
                  {p.studyGoal && (
                    <p className="mt-0.5 text-[10px] text-slate-600 dark:text-slate-300 truncate">
                      {p.studyGoal}
                    </p>
                  )}
                  <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                    {unlocked
                      ? 'Verified & Unlocked'
                      : p.approved
                      ? 'Approved · Confirming'
                      : 'Awaiting Verification'}
                  </p>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Right Learner Approval & Support Team Reply Desk */}
      <div className="lg:col-span-8 space-y-5">
        {!selectedProfile ? (
          <div className="arch-surface rounded-2xl p-8 text-center text-xs text-slate-500">
            Select a learner on the left to manage portal unlocking or reply via
            DIAS Support Team.
          </div>
        ) : (
          <>
            {/* Enrolment & Payment Controls */}
            <div className="arch-surface rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 dark:border-white/10 pb-3">
                <div>
                  <p className="font-mono text-xs text-cyan-700 dark:text-cyan-400">
                    UID: {selectedProfile.uid} · {selectedProfile.device}
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    {selectedProfile.handle} ({selectedProfile.email})
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Interest: {selectedProfile.startingCourse}
                    {selectedProfile.studyGoal
                      ? ` · Goal: ${selectedProfile.studyGoal}`
                      : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={savingApproval}
                    onClick={() => void handleQuickUnlockAll()}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 text-xs font-semibold text-white"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Verify &amp; Unlock All (CS101–CS106)</span>
                  </button>
                  <button
                    type="button"
                    disabled={savingApproval}
                    onClick={() => void handleSaveApproval()}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 text-xs font-semibold text-white"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>
                      {savingApproval ? 'Saving...' : 'Save Access & Notify'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 dark:border-white/10 p-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={approved}
                    onChange={(e) => setApproved(e.target.checked)}
                    className="h-4 w-4 rounded"
                  />
                  <span>
                    <strong>Enrolment Approved</strong> (Consent verified)
                  </span>
                </label>

                <label className="flex items-center gap-2.5 rounded-xl border border-slate-200 dark:border-white/10 p-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={paymentConfirmed}
                    onChange={(e) => setPaymentConfirmed(e.target.checked)}
                    className="h-4 w-4 rounded"
                  />
                  <span>
                    <strong>Payment Confirmed</strong> (Unlocks Knowledge &amp;
                    RSS)
                  </span>
                </label>
              </div>

              <div className="space-y-1.5 text-xs">
                <span className="block font-semibold">
                  Approved Foundation Courses
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {FOUNDATION_CODES.map((code) => {
                    const active = approvedCourses.includes(code);
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => toggleCourse(code)}
                        className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold ${
                          active
                            ? 'border-emerald-500 bg-emerald-500/20 text-emerald-800 dark:text-[#00FF66]'
                            : 'border-slate-300 dark:border-white/15 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {code}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="text-xs">
                <label className="block font-semibold mb-1">
                  Learner Status Notice (Displayed cleanly without Admin title)
                </label>
                <input
                  type="text"
                  value={supportStatusNote}
                  onChange={(e) => setSupportStatusNote(e.target.value)}
                  placeholder="e.g. Payment verified; Student Portal Foundation materials unlocked."
                  className="min-h-[40px] w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
                />
              </div>

              {/* Editable Learner Profile Details */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/10 space-y-3 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900 dark:text-white">
                    <UserCog className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                    <span>Edit Learner Profile Record</span>
                  </span>
                  <button
                    type="button"
                    disabled={savingProfile}
                    onClick={() => void handleSaveProfileDetails()}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/12 hover:bg-cyan-500/20 px-3 font-semibold text-cyan-800 dark:text-cyan-300"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>{savingProfile ? 'Saving...' : 'Save Profile Details'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                      Learner Handle
                    </label>
                    <input
                      type="text"
                      value={editHandle}
                      onChange={(e) => setEditHandle(e.target.value)}
                      className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                      Primary Study Device
                    </label>
                    <input
                      type="text"
                      value={editDevice}
                      onChange={(e) => setEditDevice(e.target.value)}
                      className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                      Target / Starting Track
                    </label>
                    <input
                      type="text"
                      value={editStartingCourse}
                      onChange={(e) => setEditStartingCourse(e.target.value)}
                      className="min-h-[38px] w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-500 dark:text-slate-400 mb-1">
                    Study Goal / Coordinator Context
                  </label>
                  <textarea
                    rows={2}
                    value={editStudyGoal}
                    onChange={(e) => setEditStudyGoal(e.target.value)}
                    placeholder="Optional learner study objective or coordinator tracking notes..."
                    className="w-full rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 p-2.5 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* DIAS Support Team Masked Inbox */}
            <div className="arch-surface rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 pb-3">
                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-violet-700 dark:text-violet-300">
                    <LifeBuoy className="h-4 w-4" />
                    <span>SUPPORT TEAM DISPATCH (MASKED AS DIAS SUPPORT TEAM)</span>
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Replies sent here appear to the student solely as{' '}
                    <strong>DIAS Support Team</strong> or{' '}
                    <strong>System Updates &amp; Notifications</strong>.
                  </p>
                </div>
                {selectedThread?.unreadBySupport && (
                  <span className="rounded-lg bg-rose-500/15 px-2.5 py-1 text-[11px] font-semibold text-rose-700 dark:text-rose-300">
                    New Learner Message
                  </span>
                )}
              </div>

              <div className="space-y-2.5 max-h-[280px] overflow-y-auto pr-1">
                {threadMessages.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-4">
                    No messages in this support thread yet.
                  </p>
                ) : (
                  threadMessages.map((m) => (
                    <div
                      key={m.id}
                      className={`rounded-xl border p-3 text-xs space-y-1 ${
                        m.senderRole === 'learner'
                          ? 'border-cyan-500/30 bg-cyan-500/8'
                          : 'border-violet-500/30 bg-white/60 dark:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] text-slate-500">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {m.senderLabel} · {m.category}
                        </span>
                        <span>
                          {m.createdAt
                            ? new Date(m.createdAt).toLocaleString()
                            : ''}
                        </span>
                      </div>
                      <p className="whitespace-pre-wrap text-slate-800 dark:text-slate-100">
                        {m.body}
                      </p>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleSendReply} className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-white/10">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <select
                    value={replyCategory}
                    onChange={(e) =>
                      setReplyCategory(
                        e.target.value as
                          | 'message'
                          | 'system_update'
                          | 'notification'
                      )
                    }
                    className="min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs font-medium"
                  >
                    <option value="message">Support Reply</option>
                    <option value="system_update">System Update</option>
                    <option value="notification">Notification</option>
                  </select>
                  <input
                    type="text"
                    value={replyBody}
                    onChange={(e) => setReplyBody(e.target.value)}
                    placeholder="Reply as DIAS Support Team..."
                    className="sm:col-span-3 min-h-[40px] rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-slate-900 px-3 text-xs"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={sendingReply || !replyBody.trim()}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-4 text-xs font-semibold text-white"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>
                      {sendingReply ? 'Dispatching...' : 'Send as DIAS Support Team'}
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
