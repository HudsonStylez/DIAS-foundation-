import { useEffect, useState } from 'react';

interface UserAvatarProps {
  photoURL?: string | null;
  name?: string | null;
  email?: string | null;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showOnlineDot?: boolean;
  className?: string;
}

function getInitials(name?: string | null, email?: string | null): string {
  const source = (name || email || 'DIAS').trim();
  if (!source) return 'D';
  const parts = source.split(/[\s.@_-]+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export function UserAvatar({
  photoURL,
  name,
  email,
  size = 'sm',
  showOnlineDot = true,
  className = '',
}: UserAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [photoURL]);

  const sizeClass =
    size === 'xs'
      ? 'h-6 w-6 text-[10px]'
      : size === 'sm'
      ? 'h-8 w-8 text-xs'
      : size === 'md'
      ? 'h-10 w-10 text-sm'
      : 'h-12 w-12 text-base';

  const dotSizeClass =
    size === 'xs'
      ? 'h-2 w-2 -bottom-0.5 -right-0.5'
      : size === 'sm'
      ? 'h-2.5 w-2.5 bottom-0 right-0'
      : 'h-3 w-3 bottom-0 right-0';

  const safePhoto =
    photoURL &&
    !imgFailed &&
    /^https?:\/\//i.test(photoURL.trim())
      ? photoURL.trim()
      : null;

  const label = name || email || 'Signed-in DIAS Learner';

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full ${sizeClass} ${className}`}
    >
      {safePhoto ? (
        <img
          src={safePhoto}
          alt={`${label} profile portrait`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full rounded-full object-cover ring-1 ring-emerald-500/45 dark:ring-[#00FF66]/50 shadow-sm"
        />
      ) : (
        <span
          aria-label={label}
          className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-cyan-600 to-emerald-600 dark:from-[#00FF66] dark:to-cyan-400 font-mono font-bold text-white dark:text-[#020503] ring-1 ring-white/30"
        >
          {getInitials(name, email)}
        </span>
      )}

      {showOnlineDot && (
        <span
          aria-hidden="true"
          className={`absolute rounded-full bg-emerald-500 dark:bg-[#00FF66] ring-2 ring-white dark:ring-[#05070D] ${dotSizeClass}`}
        />
      )}
    </span>
  );
}
