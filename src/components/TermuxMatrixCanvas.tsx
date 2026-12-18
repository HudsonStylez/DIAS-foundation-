import { useEffect, useRef } from 'react';
import { ThemeMode } from '../types/programme';

interface TermuxMatrixCanvasProps {
  variant?: 'ambient' | 'terminal';
  paused?: boolean;
  liteMode?: boolean;
  theme?: ThemeMode;
  className?: string;
}

const STREAM_TOKENS = [
  '0',
  '1',
  '0',
  '1',
  '01',
  '10',
  'A',
  'F',
  'C',
  '7',
  '3',
  '9',
  'E',
  ':',
  '/',
  '$',
  '>',
  '#',
  '{',
  '}',
  'λ',
  '≡',
];

const PROTOCOL_WORDS = [
  'CS101',
  'CS102',
  'CS103',
  'CS104',
  'CS105',
  'CS106',
  'DIAS',
  'LINUX',
  'CHMOD',
  'TCPDUMP',
  'SHA256',
  'DIG',
  'SSH',
  'SUDO',
  'ETHQ',
  'HASH',
];

interface MatrixColumn {
  x: number;
  headRow: number;
  baseSpeed: number;
  phase: number;
  trailLength: number;
  depth: 0 | 1 | 2; // 0 = deep far layer, 1 = mid layer, 2 = near accent layer
  fontSize: number;
  accentHue: 'emerald' | 'cyan' | 'gold';
  rowOffsetSeed: number;
  activeWord: string | null;
}

export function TermuxMatrixCanvas({
  variant = 'ambient',
  paused = false,
  liteMode = false,
  theme = 'light',
  className = '',
}: TermuxMatrixCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || liteMode) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isStatic = paused;

    let animId = 0;
    let width = 0;
    let height = 0;
    let columns: MatrixColumn[] = [];
    let tickStep = 0;

    const buildColumns = () => {
      const parent = canvas.parentElement;
      const rect = parent?.getBoundingClientRect();
      width =
        variant === 'ambient'
          ? Math.max(window.innerWidth || 0, Math.round(rect?.width || 0), 320)
          : Math.max(Math.round(rect?.width || parent?.clientWidth || 0), 360);
      height =
        variant === 'ambient'
          ? Math.max(window.innerHeight || 0, Math.round(rect?.height || 0), 420)
          : Math.max(Math.round(rect?.height || parent?.clientHeight || 0), 280);

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const spacing = variant === 'terminal' ? 14 : 16;
      const count = Math.max(18, Math.floor(width / spacing));
      columns = Array.from({ length: count }, (_, idx) => {
        const depthSelector = (idx * 7 + (idx % 3)) % 20;
        const depth: 0 | 1 | 2 =
          depthSelector < 6 ? 0 : depthSelector < 13 ? 1 : 2;
        const fontSize =
          variant === 'terminal'
            ? depth === 2
              ? 14
              : depth === 1
              ? 12
              : 11
            : depth === 0
            ? 12
            : depth === 1
            ? 14
            : 16;
        const trailLength = depth === 0 ? 19 : depth === 1 ? 23 : 27;
        const maxRows = Math.max(24, Math.ceil(height / fontSize) + trailLength);
        const baseSpeed = depth === 0 ? 0.25 : depth === 1 ? 0.42 : 0.6;
        const waveRow =
          ((idx * 6.7) % maxRows) +
          Math.sin(idx * 0.45) * 4 +
          trailLength * 0.7;
        const accentHue: MatrixColumn['accentHue'] =
          idx % 5 === 0 ? 'gold' : idx % 3 === 0 ? 'cyan' : 'emerald';
        return {
          x: idx * spacing + (depth === 0 ? 2 : 0),
          headRow: Math.max(8, waveRow % maxRows),
          baseSpeed: baseSpeed + (idx % 5) * 0.032,
          phase: idx * 0.38,
          trailLength,
          depth,
          fontSize,
          accentHue,
          rowOffsetSeed: (idx * 31 + 17) % 997,
          activeWord:
            idx % 4 === 0
              ? PROTOCOL_WORDS[idx % PROTOCOL_WORDS.length]
              : null,
        };
      });
    };

    buildColumns();

    const glyphForCell = (col: MatrixColumn, row: number, step: number) => {
      if (col.activeWord && row >= 0) {
        const mod = (row + col.rowOffsetSeed) % 15;
        if (mod < col.activeWord.length) {
          return col.activeWord.charAt(mod);
        }
      }
      const shimmer =
        (row + col.rowOffsetSeed + Math.floor(step / 5)) % 13 === 0 ? 1 : 0;
      const index =
        Math.abs(row * 13 + col.rowOffsetSeed * 7 + shimmer * 5) %
        STREAM_TOKENS.length;
      return STREAM_TOKENS[index];
    };

    const drawFrame = (advance: boolean) => {
      if (width <= 0 || height <= 0) return;
      ctx.clearRect(0, 0, width, height);
      tickStep += 1;

      for (let i = 0; i < columns.length; i += 1) {
        const col = columns[i];
        const maxRows = Math.max(
          18,
          Math.ceil(height / col.fontSize) + col.trailLength
        );

        if (advance) {
          const waveDelta = 0.06 * Math.sin(col.phase + tickStep * 0.025);
          col.headRow += Math.max(0.16, col.baseSpeed + waveDelta);
          if (col.headRow - col.trailLength > Math.ceil(height / col.fontSize)) {
            col.headRow = -Math.random() * 6;
          }
        }

        ctx.font = `${col.depth === 2 ? 700 : 500} ${col.fontSize}px "JetBrains Mono", ui-monospace, monospace`;
        const headInt = Math.floor(col.headRow);

        for (let offset = 0; offset < col.trailLength; offset += 1) {
          const row = headInt - offset;
          if (row < 0) continue;
          const y = row * col.fontSize;
          if (y > height + col.fontSize) continue;

          const falloff = Math.exp(-offset * 0.12);
          let alpha = 0;

          if (variant === 'terminal') {
            if (theme === 'dark' || theme === 'vignette') {
              const depthGain = col.depth === 2 ? 0.96 : col.depth === 1 ? 0.72 : 0.46;
              alpha = (offset === 0 ? 1 : falloff * 0.8) * depthGain;
            } else {
              const depthGain = col.depth === 2 ? 0.82 : col.depth === 1 ? 0.6 : 0.38;
              alpha = (offset === 0 ? 0.96 : falloff * 0.74) * depthGain;
            }
          } else if (theme === 'vignette') {
            const depthGain = col.depth === 2 ? 0.88 : col.depth === 1 ? 0.62 : 0.38;
            alpha = (offset === 0 ? 0.98 : falloff * 0.76) * depthGain;
          } else if (theme === 'dark') {
            const depthGain = col.depth === 2 ? 0.85 : col.depth === 1 ? 0.58 : 0.36;
            alpha = (offset === 0 ? 0.96 : falloff * 0.72) * depthGain;
          } else {
            const depthGain = col.depth === 2 ? 0.72 : col.depth === 1 ? 0.48 : 0.3;
            alpha = (offset === 0 ? 0.92 : falloff * 0.68) * depthGain;
          }

          if (alpha < 0.02) continue;

          const clamped = Math.min(1, alpha).toFixed(3);
          if (offset === 0) {
            ctx.shadowBlur = theme === 'light' ? 0 : 8;
            if (theme === 'vignette') {
              ctx.shadowColor = 'rgba(253, 224, 71, 0.55)';
              ctx.fillStyle =
                col.accentHue === 'cyan'
                  ? `rgba(224, 242, 254, ${clamped})`
                  : `rgba(254, 249, 195, ${clamped})`;
            } else if (theme === 'dark') {
              ctx.shadowColor =
                col.accentHue === 'cyan'
                  ? 'rgba(34, 211, 238, 0.5)'
                  : 'rgba(0, 255, 102, 0.55)';
              ctx.fillStyle =
                col.accentHue === 'cyan'
                  ? `rgba(207, 250, 254, ${clamped})`
                  : `rgba(220, 252, 231, ${clamped})`;
            } else {
              ctx.shadowColor = 'transparent';
              ctx.fillStyle =
                col.accentHue === 'cyan'
                  ? `rgba(8, 51, 68, ${clamped})`
                  : `rgba(6, 78, 59, ${clamped})`;
            }
          } else {
            ctx.shadowBlur = 0;
            if (theme === 'vignette') {
              ctx.fillStyle =
                col.accentHue === 'gold'
                  ? `rgba(251, 191, 36, ${clamped})`
                  : col.accentHue === 'cyan'
                  ? `rgba(56, 189, 248, ${clamped})`
                  : `rgba(16, 220, 120, ${clamped})`;
            } else if (theme === 'dark') {
              ctx.fillStyle =
                col.accentHue === 'gold'
                  ? `rgba(250, 204, 21, ${(Math.min(1, alpha) * 0.72).toFixed(3)})`
                  : col.accentHue === 'cyan'
                  ? `rgba(34, 211, 238, ${clamped})`
                  : `rgba(0, 255, 102, ${clamped})`;
            } else {
              ctx.fillStyle =
                col.accentHue === 'cyan'
                  ? `rgba(14, 116, 144, ${clamped})`
                  : `rgba(4, 120, 87, ${clamped})`;
            }
          }

          const ch = glyphForCell(col, row % maxRows, tickStep);
          ctx.fillText(ch, col.x, y);
        }
        ctx.shadowBlur = 0;
      }
    };

    const handleResize = () => {
      buildColumns();
      if (isStatic) drawFrame(false);
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
      resizeObserver = new ResizeObserver(() => {
        handleResize();
      });
      resizeObserver.observe(canvas.parentElement);
    }

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (isStatic) drawFrame(false);
      });
    }

    if (isStatic) {
      drawFrame(false);
      window.addEventListener('resize', handleResize);
      return () => {
        resizeObserver?.disconnect();
        window.removeEventListener('resize', handleResize);
      };
    }

    let lastTick = 0;
    const frameInterval = prefersReduced
      ? 68
      : variant === 'terminal'
      ? 36
      : 42;

    const loop = (ts: number) => {
      animId = window.requestAnimationFrame(loop);
      if (document.visibilityState === 'hidden') return;
      if (ts - lastTick < frameInterval) return;
      lastTick = ts;
      drawFrame(true);
    };

    drawFrame(true);
    animId = window.requestAnimationFrame(loop);
    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(animId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [variant, paused, liteMode, theme]);

  if (liteMode) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ width: '100%', height: '100%' }}
      className={`pointer-events-none block ${className}`}
    />
  );
}
