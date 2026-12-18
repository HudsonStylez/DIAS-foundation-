import {
  ArrowRight,
  Bookmark,
  Check,
  Copy,
  CornerDownLeft,
  ExternalLink,
  Lock,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
  Terminal,
  Trash2,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { DEFAULT_TUITION_TIERS, HERO_VISUAL_PATH } from '../data/curriculum';
import { isSafeExternalUrl } from '../lib/imageAutoscale';
import { StudyHintBulb } from './StudyHintBulb';
import { TermuxMatrixCanvas } from './TermuxMatrixCanvas';

interface DispatchAction {
  channel: 'whatsapp' | 'email';
  code: string;
  recipientLabel: string;
  href: string;
  payloadText: string;
}

interface TerminalLogEntry {
  id: string;
  cmd?: string;
  lines: string[];
  tone?: 'info' | 'success' | 'warn';
  dispatch?: DispatchAction;
}

interface InteractiveTerminalProps {
  compact?: boolean;
  className?: string;
}

const VALID_CODES = new Set([
  'DIAS-2026',
  'CS101',
  'CS102',
  'CS103',
  'CS104',
  'CS105',
  'CS106',
]);

const CHEAT_SHEETS: Record<string, string[]> = {
  linux: [
    '[LINUX ESSENTIALS CHEATSHEET]',
    '  ls -la /var/log          Inspect permissions & timestamps',
    '  chmod 600 ~/.ssh/id_ed   Lock private SSH key permissions',
    '  grep -rnE "ERR|FAIL" .   Search patterns cleanly across logs',
    '  ps aux | sort -nk 4      Sort running processes by memory use',
    '  sha256sum file.tar.gz    Verify file integrity before execution',
  ],
  network: [
    '[NETWORKING & PACKET DIAGNOSTICS]',
    '  ip addr show             Inspect active NIC interfaces & CIDRs',
    '  ss -tulnp                List open TCP/UDP sockets & owning PIDs',
    '  dig +short mx dias.edu   Query DNS records cleanly',
    '  tcpdump -i any -c 20     Capture 20 packets inside authorised lab',
    '  curl -I https://host     Inspect TLS & HTTP response headers',
  ],
  termux: [
    '[ANDROID TERMUX WORKBENCH SETUP]',
    '  termux-setup-storage     Grant scoped ~/storage/shared access',
    '  pkg update && pkg upgrade -y',
    '  pkg install -y python openssh git iproute2 dnsutils',
    '  python3 -m venv ~/dias   Isolate Python course dependencies',
  ],
  python: [
    '[PYTHON SECURITY AUTOMATION]',
    '  python3 -m http.server 8080 --bind 127.0.0.1',
    '  python3 -c "import hashlib; print(hashlib.sha256(b\'dias\').hexdigest())"',
    '  python3 -m json.tool payload.json   Pretty-print API responses',
  ],
  secops: [
    '[DEFENSIVE SECOPS TRIAGE]',
    '  1. Preserve evidence timestamps before restarting services',
    '  2. Isolate suspicious PID / port via ss -tulnp & lsof',
    '  3. Hash suspicious artefacts with sha256sum before inspection',
    '  4. Cross-check CVEs inside DIAS Student Portal Security RSS',
  ],
};

export function InteractiveTerminal({
  compact = false,
  className = '',
}: InteractiveTerminalProps) {
  const {
    theme,
    setThemeMode,
    cycleTheme,
    liteMode,
    matrixPaused,
    toggleMatrixPaused,
    siteSettings,
    courses,
    user,
    resolvedUserEmail,
    isAdmin,
    learnerProfile,
    isApprovedLearner,
    activeCourseCode,
    activeModuleIndex,
    lastActiveDevice,
    totalMilestonesProgress,
    terminalHistory,
    terminalNotes,
    recordTerminalCommand,
    addTerminalNote,
    deleteTerminalNote,
    clearTerminalHistory,
    navigate,
  } = useStudy();

  const [imgError, setImgError] = useState(false);
  const [terminalView, setTerminalView] = useState<
    'start' | 'courses' | 'map' | 'dispatch' | 'cli'
  >('start');

  // CLI State
  const [cmdInput, setCmdInput] = useState('');
  const [localHistory, setLocalHistory] = useState<string[]>([
    'help',
    'cheats linux',
    'dispatch',
  ]);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [terminalLogs, setTerminalLogs] = useState<TerminalLogEntry[]>([
    {
      id: 'boot-1',
      lines: [
        'DIAS Hacker Shell ready. Type "help", "cheats linux", "dispatch", or "pricing".',
      ],
      tone: 'info',
    },
  ]);

  // Visual Dispatch Form Builder (inside Dispatch tab)
  const [dispatchChannel, setDispatchChannel] = useState<'whatsapp' | 'email'>(
    'whatsapp'
  );
  const [dispatchCode, setDispatchCode] = useState('DIAS-2026');
  const [dispatchEmailTarget, setDispatchEmailTarget] = useState(
    'jadaistudios.offcll@gmail.com'
  );
  const [dispatchMessage, setDispatchMessage] = useState('');

  const inputRef = useRef<HTMLInputElement | null>(null);
  const logEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (terminalView === 'cli') {
      logEndRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [terminalLogs, terminalView]);

  const effectiveHistory =
    user && isApprovedLearner && terminalHistory.length > 0
      ? terminalHistory
      : localHistory;

  const userDisplayLabel =
    learnerProfile?.handle ||
    user?.displayName ||
    resolvedUserEmail ||
    user?.email ||
    '';
  const accountEmail = resolvedUserEmail || user?.email || '';
  const visibleCourses = courses.filter((c) => c.publishState !== 'draft');
  const waNumber = (
    siteSettings.whatsappEscalationNumber || '2348127636057'
  ).replace(/[^\d]/g, '');

  const appendLog = (
    cmd: string,
    lines: string[],
    tone: TerminalLogEntry['tone'] = 'info',
    dispatch?: DispatchAction
  ) => {
    setTerminalLogs((prev) => [
      ...prev.slice(-22),
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        cmd,
        lines,
        tone,
        dispatch,
      },
    ]);
  };

  const handleCopyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const runCommand = async (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const parts = trimmed.split(/\s+/);
    const base = parts[0].toLowerCase();
    const restParts = parts.slice(1);
    const arg = restParts.join(' ').trim();

    setLocalHistory((prev) =>
      prev[prev.length - 1] === trimmed ? prev : [...prev.slice(-24), trimmed]
    );
    if (user && isApprovedLearner) {
      recordTerminalCommand(trimmed);
    }

    setHistoryCursor(-1);
    setCmdInput('');
    setTerminalView('cli');

    if (base === 'clear' || base === 'cls') {
      setTerminalLogs([
        {
          id: `clear-${Date.now()}`,
          lines: [
            'Terminal buffer cleared. Type "help" for commands or "dispatch" for messaging.',
          ],
          tone: 'info',
        },
      ]);
      return;
    }

    if (base === 'help' || base === '?') {
      appendLog(trimmed, [
        'DIAS Interactive Terminal Commands:',
        '  cheats [linux|network|termux|python|secops]  Hacker reference sheets',
        '  setup [termux|bandit|wsl]                    Lab bootstrap steps',
        '  wa <code> <message>                          Activate & prepare WhatsApp',
        '  mail <email> <code> <message>                Activate & prepare Email',
        '  dispatch                                     Show dispatch syntax & codes',
        '  ls / open CS101..CS106                       Browse & launch courses',
        '  pricing / resources / discover               Tuition & study portals',
        '  save <note> / notes / delnote <n>            Cloud notes (verified only)',
        '  whoami / history / theme [light|dark|vignette] / matrix / clear',
      ]);
      return;
    }

    if (base === 'dispatch') {
      appendLog(
        trimmed,
        [
          '[DISPATCH GATEWAY INSTRUCTIONS]',
          'Valid Activation Codes: DIAS-2026 | CS101 | CS102 | CS103 | CS104 | CS105 | CS106',
          'WhatsApp syntax:',
          '  wa DIAS-2026 Hello admin, requesting CS101 verification for my Gmail.',
          'Email forward syntax:',
          '  mail jadaistudios.offcll@gmail.com DIAS-2026 Verify my Student Portal access.',
        ],
        'info'
      );
      return;
    }

    if (base === 'wa' || base === 'whatsapp') {
      if (restParts.length === 0) {
        appendLog(
          trimmed,
          [
            `WhatsApp Desk: +${waNumber}`,
            'Syntax: wa <ACTIVATION_CODE> <message>',
            'Example: wa DIAS-2026 Requesting verification review for CS101.',
          ],
          'warn'
        );
        return;
      }
      const codeCandidate = restParts[0].toUpperCase();
      const body = restParts.slice(1).join(' ').trim();
      if (!VALID_CODES.has(codeCandidate)) {
        appendLog(
          trimmed,
          [
            `Activation code "${codeCandidate}" not recognised.`,
            'Use a valid code: DIAS-2026 or CS101..CS106.',
          ],
          'warn'
        );
        return;
      }
      if (body.length < 4) {
        appendLog(
          trimmed,
          [
            'Please include a short message after the activation code (min 4 chars).',
          ],
          'warn'
        );
        return;
      }
      const payload = [
        `[DIAS VERIFIED DISPATCH · ${codeCandidate}]`,
        `From: ${userDisplayLabel || 'DIAS Visitor'} (${accountEmail || 'Guest'})`,
        `Message: ${body}`,
      ].join('\n');
      const href = `https://wa.me/${waNumber}?text=${encodeURIComponent(payload)}`;
      appendLog(
        trimmed,
        [
          `Code [${codeCandidate}] authenticated. WhatsApp relay ready for +${waNumber}.`,
        ],
        'success',
        {
          channel: 'whatsapp',
          code: codeCandidate,
          recipientLabel: `+${waNumber}`,
          href,
          payloadText: payload,
        }
      );
      return;
    }

    if (base === 'mail' || base === 'email') {
      if (restParts.length < 3) {
        appendLog(
          trimmed,
          [
            'Syntax: mail <recipient@domain> <ACTIVATION_CODE> <message>',
            'Example: mail jadaistudios.offcll@gmail.com DIAS-2026 Please verify my Gmail.',
          ],
          'warn'
        );
        return;
      }
      const targetEmail = restParts[0].trim();
      const codeCandidate = restParts[1].toUpperCase();
      const body = restParts.slice(2).join(' ').trim();

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(targetEmail)) {
        appendLog(
          trimmed,
          [`Invalid email address "${targetEmail}". Enter a valid email.`],
          'warn'
        );
        return;
      }
      if (!VALID_CODES.has(codeCandidate)) {
        appendLog(
          trimmed,
          [
            `Activation code "${codeCandidate}" invalid. Use DIAS-2026 or CS101..CS106.`,
          ],
          'warn'
        );
        return;
      }
      if (body.length < 4) {
        appendLog(
          trimmed,
          ['Message body too short. Include clear details after the activation code.'],
          'warn'
        );
        return;
      }

      const subject = `DIAS Dispatch [${codeCandidate}] — ${userDisplayLabel || accountEmail || 'Learner'}`;
      const payload = [
        `Activation Code: ${codeCandidate}`,
        `Sender Account: ${accountEmail || 'Guest Visitor'}`,
        '',
        body,
      ].join('\n');
      const href = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(payload)}`;

      appendLog(
        trimmed,
        [
          `Code [${codeCandidate}] authenticated. Email forward prepared for ${targetEmail}.`,
        ],
        'success',
        {
          channel: 'email',
          code: codeCandidate,
          recipientLabel: targetEmail,
          href,
          payloadText: payload,
        }
      );
      return;
    }

    if (base === 'cheats' || base === 'cheat') {
      const topic = (arg || 'linux').toLowerCase();
      const sheet = CHEAT_SHEETS[topic];
      if (!sheet) {
        appendLog(
          trimmed,
          [
            `Available cheat topics: ${Object.keys(CHEAT_SHEETS).join(', ')}`,
            'Example: cheats network',
          ],
          'warn'
        );
        return;
      }
      appendLog(trimmed, sheet, 'success');
      return;
    }

    if (base === 'setup') {
      const target = (arg || 'termux').toLowerCase();
      if (target === 'bandit') {
        appendLog(
          trimmed,
          [
            '[OVER-THE-WIRE BANDIT SANDBOX SETUP]',
            '  ssh bandit0@bandit.labs.overthewire.org -p 2220',
            '  Password for level 0: bandit0',
            '  Tip: Log every solved flag inside your verified terminal notes!',
          ],
          'success'
        );
        return;
      }
      if (target === 'wsl') {
        appendLog(
          trimmed,
          [
            '[WINDOWS WSL2 LAB SETUP]',
            '  wsl --install -d Ubuntu',
            '  sudo apt update && sudo apt install -y python3-venv tcpdump dnsutils',
          ],
          'success'
        );
        return;
      }
      appendLog(trimmed, CHEAT_SHEETS.termux, 'success');
      return;
    }

    if (base === 'pricing' || base === 'tuition') {
      const tiers =
        siteSettings.tuitionTiers && siteSettings.tuitionTiers.length > 0
          ? siteSettings.tuitionTiers
          : DEFAULT_TUITION_TIERS;
      appendLog(
        trimmed,
        [
          '[DIAS FOUNDATION TUITION & SPONSOR SCHOLARSHIPS]',
          ...tiers.map(
            (t) =>
              `  • ${t.title}: ${t.priceUsd}${t.priceLocal ? ` (${t.priceLocal})` : ''} [${t.cadence}] — ${t.summary}`
          ),
        ],
        'success'
      );
      return;
    }

    if (base === 'ls' || base === 'courses') {
      appendLog(
        trimmed,
        visibleCourses.map(
          (c) => `${c.code}  ${c.title} [${c.cohortStatusLabel}]`
        ),
        'success'
      );
      return;
    }

    if (base === 'open' || /^cs10[1-6]$/i.test(base)) {
      const targetCode = (/^cs10[1-6]$/i.test(base) ? base : arg).toUpperCase();
      const matched = visibleCourses.find(
        (c) => c.code.toUpperCase() === targetCode
      );
      if (!matched) {
        appendLog(
          trimmed,
          [`Course "${targetCode || '(missing)'}" not found. Try: open CS101`],
          'warn'
        );
        return;
      }
      appendLog(
        trimmed,
        [`Launching ${matched.code}: ${matched.title}...`],
        'success'
      );
      navigate('foundation', matched.code);
      return;
    }

    if (base === 'save') {
      if (!user || !isApprovedLearner) {
        appendLog(
          trimmed,
          [
            '[RESTRICTED · CLOUD SAVE DENIED]',
            'Terminal notes only save for signed-in, admin-verified DIAS students.',
            'Sign in with Gmail in Student Portal and complete verification to unlock cloud saving.',
          ],
          'warn'
        );
        return;
      }
      if (!arg) {
        appendLog(trimmed, ['Usage: save <your study note or flag>'], 'warn');
        return;
      }
      try {
        addTerminalNote(`[${activeCourseCode}] ${arg}`);
        appendLog(
          trimmed,
          [`Note synced to Firestore (${activeCourseCode}): "${arg}"`],
          'success'
        );
      } catch (err) {
        appendLog(
          trimmed,
          [err instanceof Error ? err.message : 'Unable to save note.'],
          'warn'
        );
      }
      return;
    }

    if (base === 'notes') {
      if (!user || !isApprovedLearner) {
        appendLog(
          trimmed,
          [
            'Terminal notes require a signed-in verified DIAS student account.',
          ],
          'warn'
        );
        return;
      }
      if (terminalNotes.length === 0) {
        appendLog(
          trimmed,
          ['No saved cloud notes yet. Save one with: save <your note>'],
          'info'
        );
        return;
      }
      appendLog(
        trimmed,
        terminalNotes.map((n, idx) => `[${idx + 1}] ${n.text}`),
        'success'
      );
      return;
    }

    if (base === 'delnote') {
      if (!user || !isApprovedLearner) {
        appendLog(
          trimmed,
          ['Verified student sign-in required to modify cloud notes.'],
          'warn'
        );
        return;
      }
      const idx = Number.parseInt(arg, 10) - 1;
      if (Number.isNaN(idx) || idx < 0 || idx >= terminalNotes.length) {
        appendLog(
          trimmed,
          [`Specify note index 1..${Math.max(1, terminalNotes.length)}.`],
          'warn'
        );
        return;
      }
      const target = terminalNotes[idx];
      await deleteTerminalNote(target.id);
      appendLog(trimmed, [`Deleted cloud note #${idx + 1}.`], 'success');
      return;
    }

    if (base === 'history') {
      if (arg.toLowerCase() === '--clear' && user && isApprovedLearner) {
        await clearTerminalHistory();
        appendLog(trimmed, ['Cloud terminal history cleared.'], 'success');
        return;
      }
      appendLog(
        trimmed,
        [
          user && isApprovedLearner
            ? '[CLOUD SYNCED TERMINAL HISTORY]'
            : '[LOCAL SESSION HISTORY — Verify account for Cloud Sync]',
          ...effectiveHistory.slice(-12).map((h, i) => `  ${i + 1}. ${h}`),
        ],
        'info'
      );
      return;
    }

    if (base === 'resources') {
      appendLog(
        trimmed,
        [
          user
            ? 'Opening Student Resources & Knowledge Pack...'
            : 'Opening Learning Experience & Resources overview...',
        ],
        'success'
      );
      if (user) {
        navigate('portal', null, 'knowledge');
      } else {
        navigate('experience');
      }
      return;
    }

    if (base === 'discover') {
      appendLog(trimmed, ['Opening DIAS Discover & Threat Briefings...'], 'success');
      navigate('discover');
      return;
    }

    if (base === 'portal') {
      appendLog(trimmed, ['Opening DIAS Student Portal...'], 'success');
      navigate('portal');
      return;
    }

    if (base === 'about' || base === 'founder') {
      appendLog(trimmed, ['Opening About the Founder gallery & essays...'], 'success');
      navigate('about');
      return;
    }

    if (base === 'promo' || base === 'promotion' || base === 'flier') {
      appendLog(trimmed, ['Opening Marketing Flier & Sponsors page...'], 'success');
      navigate('promotion');
      return;
    }

    if (base === 'enquiries' || base === 'enquire') {
      appendLog(trimmed, ['Opening Jadai Studios Enquiries...'], 'success');
      navigate('enquiries');
      return;
    }

    if (base === 'discord') {
      if (isSafeExternalUrl(siteSettings.discordInviteUrl)) {
        appendLog(
          trimmed,
          [`ETHQ Discord classroom ready: ${siteSettings.discordInviteUrl}`],
          'success'
        );
      }
      navigate('portal');
      return;
    }

    if (base === 'whoami') {
      if (!user) {
        appendLog(
          trimmed,
          [
            'Session: Guest Visitor (Ephemeral Volatile Shell)',
            'Note: Cloud note saving is locked until Gmail sign-in & verification.',
          ],
          'warn'
        );
      } else {
        appendLog(
          trimmed,
          [
            `Account:  ${userDisplayLabel} (${accountEmail})`,
            `Access:   ${
              isAdmin
                ? 'Verified Administrator Studio'
                : isApprovedLearner
                ? `Approved Student · ${activeCourseCode} Unit ${activeModuleIndex + 1}`
                : 'Submitted · Pending Verification (Save Locked)'
            }`,
            `Storage:  ${
              isApprovedLearner
                ? `Firestore Cloud Sync Active (${terminalNotes.length} notes · ${lastActiveDevice})`
                : 'Volatile Session Only (Unverified)'
            }`,
            `Progress: ${totalMilestonesProgress.percent}% complete`,
          ],
          'success'
        );
      }
      return;
    }

    if (base === 'theme') {
      const requested = arg.toLowerCase();
      if (
        requested === 'light' ||
        requested === 'dark' ||
        requested === 'vignette'
      ) {
        setThemeMode(requested);
        appendLog(trimmed, [`Display switched to ${requested.toUpperCase()} mode.`], 'success');
      } else {
        cycleTheme();
        appendLog(trimmed, ['Cycled display mode (Light / Dark / Sunrise Vignette).'], 'success');
      }
      return;
    }

    if (base === 'matrix') {
      toggleMatrixPaused();
      appendLog(
        trimmed,
        [matrixPaused ? 'Matrix phosphor rain resumed.' : 'Matrix phosphor rain paused.'],
        'success'
      );
      return;
    }

    if (base === 'start') {
      setTerminalView('start');
      return;
    }

    if (base === 'map') {
      setTerminalView('map');
      return;
    }

    if (base === 'admin') {
      if (isAdmin) {
        navigate('admin');
      } else {
        appendLog(
          trimmed,
          ['Faculty Google authorization required for Admin Studio.'],
          'warn'
        );
      }
      return;
    }

    appendLog(
      trimmed,
      [`Command "${base}" not recognised. Type "help" to list valid commands.`],
      'warn'
    );
  };

  const handleCommandKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (effectiveHistory.length === 0) return;
      const nextCursor =
        historyCursor === -1
          ? effectiveHistory.length - 1
          : Math.max(0, historyCursor - 1);
      setHistoryCursor(nextCursor);
      setCmdInput(effectiveHistory[nextCursor]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyCursor === -1) return;
      if (historyCursor >= effectiveHistory.length - 1) {
        setHistoryCursor(-1);
        setCmdInput('');
      } else {
        const nextCursor = historyCursor + 1;
        setHistoryCursor(nextCursor);
        setCmdInput(effectiveHistory[nextCursor]);
      }
    }
  };

  const isDarkSurface = theme === 'dark' || theme === 'vignette';

  return (
    <div
      className={`relative overflow-hidden rounded-2xl flex flex-col justify-between ${
        compact ? 'min-h-[400px] lg:min-h-full' : 'min-h-[430px]'
      } ${
        isDarkSurface
          ? theme === 'vignette'
            ? 'glass-surface border border-amber-400/35 text-[#F8F3E6]'
            : 'termux-surface text-[#E8ECF3]'
          : 'glass-surface text-slate-900'
      } ${className}`}
    >
      {/* Background Matrix & Photographic Depth */}
      {isDarkSurface ? (
        <>
          {!imgError && !liteMode && (
            <img
              src={HERO_VISUAL_PATH}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
            />
          )}
          <div className="pointer-events-none absolute inset-0">
            <TermuxMatrixCanvas
              variant="terminal"
              paused={matrixPaused}
              liteMode={liteMode}
              theme={theme}
              className="h-full w-full"
            />
          </div>
          <div className="termux-scanlines pointer-events-none absolute inset-0" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                theme === 'vignette'
                  ? 'linear-gradient(180deg, rgba(16,12,7,0.72), rgba(10,14,12,0.82))'
                  : 'linear-gradient(180deg, rgba(2,5,3,0.65), rgba(2,5,3,0.82))',
            }}
          />
        </>
      ) : (
        <>
          <div className="pointer-events-none absolute inset-0">
            <TermuxMatrixCanvas
              variant="terminal"
              paused={matrixPaused}
              liteMode={liteMode}
              theme="light"
              className="h-full w-full"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/78 via-white/48 to-white/74" />
        </>
      )}

      {/* Terminal Top Chrome */}
      <div
        className={`relative z-20 flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5 backdrop-blur-md ${
          theme === 'vignette'
            ? 'border-amber-400/30 bg-[#110D08]/85'
            : theme === 'dark'
            ? 'border-[#00FF66]/25 bg-black/80'
            : 'border-slate-200/90 bg-white/92'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => {
              setTerminalView('cli');
              inputRef.current?.focus();
            }}
            className="flex items-center gap-1.5 min-w-0 text-left"
          >
            <Terminal className="h-4 w-4 text-cyan-700 dark:text-[#00FF66] shrink-0" />
            <span className="font-terminal text-xs font-semibold text-cyan-800 dark:text-[#00FF66] truncate">
              dias@workbench:~
            </span>
          </button>

          <span
            title={
              user && isApprovedLearner
                ? 'Verified student cloud sync enabled'
                : 'Preview only — verify account to save terminal notes'
            }
            className={`hidden sm:inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
              user && isApprovedLearner
                ? 'bg-emerald-500/15 text-emerald-700 dark:text-[#00FF66]'
                : 'bg-amber-500/12 text-amber-800 dark:text-amber-300'
            }`}
          >
            {user && isApprovedLearner ? (
              <>
                <ShieldCheck className="h-3 w-3" />
                <span>Verified Save</span>
              </>
            ) : (
              <>
                <Lock className="h-3 w-3" />
                <span>Volatile</span>
              </>
            )}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <StudyHintBulb
            category="terminal"
            label="Hint"
            onRunCommand={(cmd) => void runCommand(cmd)}
          />
          <div
            className={`inline-flex rounded-lg border p-0.5 text-[10.5px] font-terminal shrink-0 ${
              isDarkSurface
                ? 'border-white/15 bg-black/65'
                : 'border-slate-200 bg-white'
            }`}
          >
            {(
              [
                ['start', 'Start'],
                ['courses', 'Units'],
                ['map', 'Map'],
                ['dispatch', 'Dispatch'],
                ['cli', 'Shell'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setTerminalView(key);
                  if (key === 'cli') {
                    window.setTimeout(() => inputRef.current?.focus(), 40);
                  }
                }}
                className={`rounded-md px-1.5 sm:px-2 py-1 transition-colors ${
                  terminalView === key
                    ? 'bg-emerald-500/20 text-emerald-800 dark:text-[#00FF66] font-semibold'
                    : 'text-slate-600 hover:text-slate-950 dark:text-[#9AA6B8] dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Viewport */}
      <div className="relative z-10 flex-1 p-3.5 sm:p-4 flex flex-col justify-between gap-3">
        {terminalView === 'start' && (
          <div className="font-terminal text-xs leading-relaxed space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setTerminalView('cli');
                  inputRef.current?.focus();
                }}
                className="inline-flex items-center gap-1.5 rounded-md bg-white/92 dark:bg-[#020503]/88 px-2.5 py-1 text-emerald-700 dark:text-[#00FF66] font-semibold backdrop-blur-sm border border-slate-200/80 dark:border-[#00FF66]/25 hover:border-emerald-500/50"
              >
                <span>$ dias --workbench --launch</span>
              </button>
              <span className="font-mono text-[10px] text-slate-600 dark:text-amber-300">
                Codes: DIAS-2026 / CS101–CS106
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate('foundation')}
              className="flex w-full items-start gap-2.5 rounded-xl border border-slate-200/90 bg-white/90 hover:bg-white dark:border-[#00FF66]/20 dark:bg-[#04090D]/86 dark:hover:bg-[#071117]/95 backdrop-blur-md p-2.5 text-left transition-colors"
            >
              <span className="text-cyan-700 dark:text-cyan-300 font-bold shrink-0">01.</span>
              <span className="text-slate-700 dark:text-[#E8ECF3]">
                <strong className="text-slate-950 dark:text-white block">
                  Foundational Syllabi (CS101–CS106)
                </strong>
                <span className="text-slate-600 dark:text-[#CBD5E1]">
                  Structured units, Termux checklists &amp; authorised tools.
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setTerminalView('dispatch')}
              className="flex w-full items-start gap-2.5 rounded-xl border border-slate-200/90 bg-white/90 hover:bg-white dark:border-[#00FF66]/20 dark:bg-[#04090D]/86 dark:hover:bg-[#071117]/95 backdrop-blur-md p-2.5 text-left transition-colors"
            >
              <span className="text-emerald-700 dark:text-[#00FF66] font-bold shrink-0">02.</span>
              <span className="text-slate-700 dark:text-[#E8ECF3]">
                <strong className="text-slate-950 dark:text-white block">
                  Command-Line WhatsApp &amp; Email Dispatch
                </strong>
                <span className="text-slate-600 dark:text-[#CBD5E1]">
                  Enter activation code DIAS-2026 to prepare &amp; forward messages.
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('portal')}
              className="flex w-full items-start gap-2.5 rounded-xl border border-slate-200/90 bg-white/90 hover:bg-white dark:border-[#00FF66]/20 dark:bg-[#04090D]/86 dark:hover:bg-[#071117]/95 backdrop-blur-md p-2.5 text-left transition-colors"
            >
              <span className="text-[#8A6D22] dark:text-[#C9A84C] font-bold shrink-0">03.</span>
              <span className="text-slate-700 dark:text-[#E8ECF3]">
                <strong className="text-slate-950 dark:text-white block">
                  Verified Student Portal &amp; Cloud Notes
                </strong>
                <span className="text-slate-600 dark:text-[#CBD5E1]">
                  Verify Gmail to save terminal notes, unlock Resources &amp; RSS.
                </span>
              </span>
            </button>
          </div>
        )}

        {terminalView === 'courses' && (
          <div className="font-terminal text-xs space-y-1.5">
            <p className="inline-block rounded-md bg-white/90 dark:bg-[#020503]/85 px-2 py-0.5 text-cyan-700 dark:text-cyan-300 font-semibold mb-1">
              $ ls ./dias/CS101-CS106
            </p>
            {visibleCourses.map((c) => (
              <button
                key={c.code}
                type="button"
                onClick={() => navigate('foundation', c.code)}
                className="flex w-full items-center justify-between gap-2 rounded-lg border border-slate-200/90 dark:border-white/10 bg-white/90 dark:bg-[#04090D]/86 px-2.5 py-2 text-left hover:bg-white dark:hover:bg-[#071117]/95 transition-colors"
              >
                <span className="text-slate-800 dark:text-[#E8ECF3] truncate">
                  <span className="text-emerald-700 dark:text-[#00FF66] font-semibold mr-2">
                    {c.code}
                  </span>
                  {c.title}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400 dark:text-[#9AA6B8] shrink-0" />
              </button>
            ))}
          </div>
        )}

        {terminalView === 'map' && (
          <div className="space-y-2.5">
            <p className="inline-block rounded-md bg-white/90 dark:bg-[#020503]/85 px-2 py-0.5 font-terminal text-xs font-semibold text-[#8A6D22] dark:text-[#C9A84C]">
              $ sysmap --layers=os,network,defence
            </p>
            <svg
              viewBox="0 0 320 130"
              className="w-full h-32 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-950/92 p-2"
              role="img"
              aria-label="Systems thinking layer topology"
            >
              <line x1="60" y1="65" x2="160" y2="35" stroke="#00FF66" strokeOpacity="0.55" strokeWidth="1.5" />
              <line x1="60" y1="65" x2="160" y2="95" stroke="#06B6D4" strokeOpacity="0.55" strokeWidth="1.5" />
              <line x1="160" y1="35" x2="260" y2="65" stroke="#00FF66" strokeOpacity="0.55" strokeWidth="1.5" />
              <line x1="160" y1="95" x2="260" y2="65" stroke="#C9A84C" strokeOpacity="0.65" strokeWidth="1.5" />
              <rect x="16" y="47" width="88" height="36" rx="8" fill="#0A0F13" stroke="#00FF66" strokeWidth="1.2" />
              <text x="60" y="69" textAnchor="middle" fill="#E8ECF3" fontSize="10" fontFamily="monospace">
                OS / Termux
              </text>
              <rect x="116" y="16" width="88" height="36" rx="8" fill="#0A0F13" stroke="#06B6D4" strokeWidth="1.2" />
              <text x="160" y="38" textAnchor="middle" fill="#E8ECF3" fontSize="10" fontFamily="monospace">
                DNS / TCP-IP
              </text>
              <rect x="116" y="78" width="88" height="36" rx="8" fill="#0A0F13" stroke="#C9A84C" strokeWidth="1.2" />
              <text x="160" y="100" textAnchor="middle" fill="#E8ECF3" fontSize="10" fontFamily="monospace">
                Python / Logs
              </text>
              <rect x="216" y="47" width="88" height="36" rx="8" fill="#0A0F13" stroke="#10B981" strokeWidth="1.2" />
              <text x="260" y="69" textAnchor="middle" fill="#E8ECF3" fontSize="10" fontFamily="monospace">
                Evidence
              </text>
            </svg>
            <button
              type="button"
              onClick={() => navigate('discover')}
              className="inline-flex items-center gap-1.5 rounded-md bg-white/90 dark:bg-[#020503]/85 px-2.5 py-1 font-terminal text-[11px] font-semibold text-cyan-700 dark:text-[#00FF66] hover:underline"
            >
              <span>Preview Visual Scenes in Discover</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        )}

        {terminalView === 'dispatch' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const cleanMsg =
                dispatchMessage.trim() ||
                `Requesting ${dispatchCode} syllabus & verification details.`;
              const cmd =
                dispatchChannel === 'whatsapp'
                  ? `wa ${dispatchCode} ${cleanMsg}`
                  : `mail ${dispatchEmailTarget.trim()} ${dispatchCode} ${cleanMsg}`;
              void runCommand(cmd);
            }}
            className="rounded-xl border border-slate-200/90 dark:border-amber-400/25 bg-white/94 dark:bg-[#060B09]/92 p-3 space-y-2.5 font-terminal text-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-emerald-700 dark:text-[#00FF66]">
                ACTIVATED DISPATCH RELAY
              </span>
              <div className="inline-flex rounded-lg border border-slate-200 dark:border-white/15 p-0.5 text-[10px]">
                <button
                  type="button"
                  onClick={() => setDispatchChannel('whatsapp')}
                  className={`inline-flex items-center gap-1 rounded px-2 py-0.5 ${
                    dispatchChannel === 'whatsapp'
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <MessageCircle className="h-3 w-3" />
                  <span>WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDispatchChannel('email')}
                  className={`inline-flex items-center gap-1 rounded px-2 py-0.5 ${
                    dispatchChannel === 'email'
                      ? 'bg-cyan-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Mail className="h-3 w-3" />
                  <span>Email Forward</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] text-slate-500 dark:text-slate-400 mb-1">
                  Activation Code
                </label>
                <select
                  value={dispatchCode}
                  onChange={(e) => setDispatchCode(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-900 px-2 py-1.5 text-[11px]"
                >
                  <option value="DIAS-2026">DIAS-2026 (Master Verification)</option>
                  {['CS101', 'CS102', 'CS103', 'CS104', 'CS105', 'CS106'].map(
                    (code) => (
                      <option key={code} value={code}>
                        {code} (Course Unit Code)
                      </option>
                    )
                  )}
                </select>
              </div>

              {dispatchChannel === 'email' ? (
                <div>
                  <label className="block text-[10px] text-slate-500 dark:text-slate-400 mb-1">
                    Forward To Email
                  </label>
                  <input
                    type="email"
                    required
                    value={dispatchEmailTarget}
                    onChange={(e) => setDispatchEmailTarget(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-900 px-2 py-1.5 text-[11px]"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-[10px] text-slate-500 dark:text-slate-400 mb-1">
                    WhatsApp Desk
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={`+${waNumber}`}
                    className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 px-2 py-1.5 text-[11px] text-slate-500"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-[10px] text-slate-500 dark:text-slate-400 mb-1">
                Message
              </label>
              <input
                type="text"
                value={dispatchMessage}
                onChange={(e) => setDispatchMessage(e.target.value)}
                placeholder="Explain your track, verification need, or question..."
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-[11px]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full min-h-[34px] items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 dark:bg-[#00FF66] dark:text-[#020503] text-[11px] font-bold text-white"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Execute Dispatch Command</span>
            </button>
          </form>
        )}

        {terminalView === 'cli' && (
          <div
            onClick={() => inputRef.current?.focus()}
            className={`font-terminal text-[11.5px] leading-5 rounded-xl border border-slate-200/90 dark:border-[#00FF66]/25 bg-white/95 dark:bg-[#030806]/92 p-3 ${
              compact ? 'h-[210px]' : 'h-[245px]'
            } overflow-y-auto space-y-2.5 cursor-text shadow-inner`}
          >
            {terminalLogs.map((entry) => (
              <div key={entry.id} className="space-y-1">
                {entry.cmd && (
                  <div className="flex items-center gap-1.5 font-semibold text-cyan-800 dark:text-[#00FF66]">
                    <span className="shrink-0">$</span>
                    <span>{entry.cmd}</span>
                  </div>
                )}
                {entry.lines.map((line, idx) => (
                  <p
                    key={`${entry.id}-${idx}`}
                    className={`whitespace-pre-wrap break-words ${
                      entry.tone === 'warn'
                        ? 'text-amber-700 dark:text-amber-300'
                        : entry.tone === 'success'
                        ? 'text-emerald-800 dark:text-emerald-200'
                        : 'text-slate-700 dark:text-[#CBD5E1]'
                    }`}
                  >
                    {line}
                  </p>
                ))}
                {entry.dispatch && (
                  <div className="mt-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-2.5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold">
                      <span className="text-emerald-800 dark:text-[#00FF66]">
                        {entry.dispatch.channel === 'whatsapp'
                          ? `WHATSAPP READY · ${entry.dispatch.recipientLabel}`
                          : `EMAIL FORWARD READY · ${entry.dispatch.recipientLabel}`}
                      </span>
                      <span className="font-mono text-amber-700 dark:text-amber-300">
                        Code: {entry.dispatch.code}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={entry.dispatch.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[30px] items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 dark:bg-[#00FF66] dark:text-[#020503] px-3 text-[11px] font-bold text-white"
                      >
                        <ExternalLink className="h-3 w-3" />
                        <span>
                          {entry.dispatch.channel === 'whatsapp'
                            ? 'Send on WhatsApp'
                            : 'Open Email App'}
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          void handleCopyText(entry.id, entry.dispatch!.payloadText)
                        }
                        className="inline-flex min-h-[30px] items-center gap-1 rounded-lg border border-slate-300 dark:border-white/20 px-2.5 text-[10.5px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/10"
                      >
                        {copiedId === entry.id ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy Payload</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div ref={logEndRef} />
          </div>
        )}

        {/* Quick Command Chips + Active Cloud Notes Strip (when verified) + Command Line */}
        <div className="space-y-2 pt-1">
          {user && isApprovedLearner && terminalNotes.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-emerald-500/25 bg-emerald-500/8 px-2.5 py-1.5 text-[10.5px] font-mono">
              <Bookmark className="h-3 w-3 text-emerald-700 dark:text-[#00FF66] shrink-0" />
              <span className="font-semibold text-emerald-800 dark:text-[#00FF66]">
                {terminalNotes.length} Cloud Note{terminalNotes.length > 1 ? 's' : ''}:
              </span>
              <span className="truncate max-w-[200px] text-slate-700 dark:text-slate-200">
                {terminalNotes[0].text}
              </span>
              <button
                type="button"
                onClick={() => void deleteTerminalNote(terminalNotes[0].id)}
                title="Delete latest note"
                className="ml-auto text-slate-500 hover:text-rose-500"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-1.5 font-terminal text-[10.5px]">
            {(
              ['help', 'cheats linux', 'setup termux', 'dispatch', 'pricing', 'whoami'] as const
            ).map((quick) => (
              <button
                key={quick}
                type="button"
                onClick={() => void runCommand(quick)}
                className="rounded-md border border-slate-200/90 dark:border-white/15 bg-white/88 dark:bg-[#050C0A]/85 px-2 py-1 font-medium text-slate-700 dark:text-[#9AA6B8] hover:border-cyan-500/50 hover:text-cyan-800 dark:hover:text-[#00FF66] transition-colors"
              >
                $ {quick}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void runCommand(cmdInput);
            }}
            onClick={() => inputRef.current?.focus()}
            className="flex items-center gap-2 rounded-xl border border-slate-300/90 dark:border-[#00FF66]/35 bg-white/95 dark:bg-[#020604]/92 px-3 py-2 shadow-sm cursor-text"
          >
            <span className="font-terminal text-xs font-bold text-emerald-700 dark:text-[#00FF66] shrink-0">
              dias:~$
            </span>
            <input
              ref={inputRef}
              type="text"
              value={cmdInput}
              onChange={(e) => setCmdInput(e.target.value)}
              onKeyDown={handleCommandKeyDown}
              placeholder="Try: cheats network, wa DIAS-2026 ..., mail ..."
              aria-label="DIAS terminal command input"
              spellCheck={false}
              autoCapitalize="none"
              autoComplete="off"
              autoCorrect="off"
              className="font-terminal min-w-0 flex-1 bg-transparent text-xs text-slate-900 dark:text-[#E8ECF3] placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Run terminal command"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-white hover:bg-slate-800 dark:bg-[#00FF66] dark:text-[#020503] dark:hover:bg-[#10B981] shrink-0 transition-colors"
            >
              <CornerDownLeft className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
