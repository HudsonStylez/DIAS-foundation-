import { ArrowRight, LogIn, LogOut, ShieldAlert, ShieldCheck, Terminal, X } from 'lucide-react';
import { useEffect } from 'react';
import { useStudy } from '../context/StudyContext';
import { JadaiStudiosMark } from './JadaiStudiosMark';
import { TermuxMatrixCanvas } from './TermuxMatrixCanvas';

interface AdminTerminalModalProps {
  open: boolean;
  onClose: () => void;
}

export function AdminTerminalModal({ open, onClose }: AdminTerminalModalProps) {
  const {
    user,
    resolvedUserEmail,
    isAdmin,
    authError,
    signInWithGoogle,
    switchGoogleAccount,
    signOutUser,
    navigate,
    liteMode,
    matrixPaused,
  } = useStudy();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleLaunchStudio = () => {
    onClose();
    navigate('admin');
  };

  const handleGoogleAuth = async () => {
    try {
      await signInWithGoogle();
    } catch {
      // Error surfaced via authError in StudyContext
    }
  };

  const handleSwitchAccount = async () => {
    try {
      await switchGoogleAccount();
    } catch {
      // Error surfaced via authError in StudyContext
    }
  };

  const displayEmail = resolvedUserEmail || user?.email || user?.uid || '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-terminal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020503]/85 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="termux-surface relative w-full max-w-xl overflow-hidden rounded-2xl text-[#E8ECF3] shadow-2xl"
      >
        {/* Cascading Termux Matrix Layer inside Terminal Gateway */}
        <div className="pointer-events-none absolute inset-0 opacity-35">
          <TermuxMatrixCanvas
            variant="terminal"
            paused={matrixPaused}
            liteMode={liteMode}
            theme="dark"
            className="h-full w-full"
          />
        </div>
        <div className="termux-scanlines pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#020503]/72 via-[#020503]/52 to-[#020503]/82" />

        <div className="relative z-10 p-5 sm:p-7 space-y-5">
          {/* Terminal Top Chrome */}
          <div className="flex items-center justify-between gap-3 border-b border-[#00FF66]/20 pb-3.5">
            <div className="flex items-center gap-2.5">
              <Terminal className="h-4 w-4 text-[#00FF66] shrink-0" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00FF66]">
                  DIAS Core · Authentication Terminal
                </p>
                <h2
                  id="admin-terminal-title"
                  className="font-serif-display text-base sm:text-lg font-bold text-white"
                >
                  DIAS Foundation Administrator Gateway
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close terminal gateway"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-white/15 bg-black/50 text-slate-300 hover:border-[#00FF66]/50 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Terminal Diagnostic Output */}
          <div className="rounded-xl border border-[#00FF66]/25 bg-black/75 p-4 font-mono text-xs leading-relaxed space-y-1.5">
            <p className="text-[#00FF66]">
              $ dias-auth --verify-gateway --source=jadai-studios-mark
            </p>
            <p className="text-[#9AA6B8]">
              [OK] Firebase Identity &amp; Firestore Security Rules bound
            </p>
            <p className="text-[#9AA6B8]">
              [POLICY] Authorised administrator Gmail allowlist active
            </p>
            <p className="text-cyan-300">
              {user
                ? `[SESSION] ${displayEmail} (${
                    isAdmin ? 'AUTHORISED ADMIN' : 'RESTRICTED — NOT AUTHORISED'
                  })`
                : '[STATUS] Awaiting Google authentication for authorised DIAS administrators'}
            </p>
          </div>

          {authError && (
            <div className="rounded-xl border border-[#C0392B]/60 bg-[#C0392B]/15 p-3.5 font-mono text-xs text-rose-200">
              [AUTH_ERR] {authError}
            </div>
          )}

          {user && !isAdmin && (
            <div className="rounded-xl border border-[#C0392B]/60 bg-[#C0392B]/15 p-4 space-y-3 text-xs">
              <div className="flex items-center gap-2 font-semibold text-rose-200">
                <ShieldAlert className="h-4 w-4 text-rose-400 shrink-0" />
                <span>Access Denied for {displayEmail}</span>
              </div>
              <p className="text-rose-100/90 leading-relaxed">
                This session is not an authorised DIAS Foundation administrator
                account. Switch Google accounts or sign out and pick{' '}
                <code className="font-mono">jadaistudios.offcll@gmail.com</code> or{' '}
                <code className="font-mono">theodouglasjr@gmail.com</code>.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleSwitchAccount()}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 px-3.5 py-1.5 font-semibold text-slate-950"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span>Switch Gmail Account</span>
                </button>
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-rose-400/40 bg-black/40 px-3.5 py-1.5 font-semibold text-rose-200 hover:bg-rose-500/20"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}

          {user && isAdmin && (
            <div className="rounded-xl border border-[#00FF66]/45 bg-[#00FF66]/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5 text-xs">
                <p className="inline-flex items-center gap-1.5 font-semibold text-[#00FF66]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Clearance Verified</span>
                </p>
                <p className="font-mono text-[#E8ECF3]">{displayEmail}</p>
              </div>
              <button
                type="button"
                onClick={handleLaunchStudio}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#00FF66] hover:bg-emerald-400 px-5 py-2 text-xs sm:text-sm font-bold text-[#020503] transition-colors shrink-0"
              >
                <span>Open Admin Studio</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {!user && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <JadaiStudiosMark variant="compact" />
              <button
                type="button"
                onClick={() => void handleGoogleAuth()}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-950 transition-colors"
              >
                <LogIn className="h-4 w-4" />
                <span>Authenticate with Google</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
