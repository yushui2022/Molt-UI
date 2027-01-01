import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { playMoltSfx } from './sfx';
import { Naiwa3DToken, NaiwaMouthChevron } from './molt-naiwa-primitives';

/* ============================================================================
 * 1. MoltIconButton — Circular 3D dimple / Aqua jewel orb icon button
 * ========================================================================== */
export interface MoltIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  skin?: MoltSkin;
  variant?: 'primary' | 'secondary' | 'accent' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export function MoltIconButton({
  skin: skinOverride,
  variant = 'secondary',
  size = 'md',
  className,
  children,
  ...props
}: MoltIconButtonProps) {
  const skin = useMoltSkin(skinOverride);
  const dim = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-12 h-12 text-base' }[size];

  if (skin === 'slop') {
    const v = {
      primary: 'bg-indigo-600 text-white hover:bg-indigo-700',
      secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50',
      accent: 'bg-purple-50 text-purple-600 border border-purple-100',
      danger: 'bg-red-50 text-red-600 border border-red-100',
    }[variant];
    return (
      <button
        type="button"
        className={cn('inline-flex items-center justify-center rounded-lg transition-all cursor-pointer', dim, v, className)}
        {...props}
      >
        {children}
      </button>
    );
  }

  if (skin === 'y2k') {
    const v = {
      primary:
        'rounded-full text-[#03101C] border border-white/85 bg-gradient-to-b from-[#A8FAFF] via-[#00E5FF] to-[#0077FF] shadow-[0_0_14px_rgba(0,240,255,0.65)]',
      secondary:
        'rounded-[2px] text-[#0D1326] bg-gradient-to-b from-white via-[#D5DFEC] to-[#94A3B8] border-2 border-t-white border-l-white border-r-[#475569] border-b-[#1E293B]',
      accent:
        'rounded-full text-white border border-pink-200 bg-gradient-to-b from-[#FF9CEE] via-[#FF2A85] to-[#7B00E0] shadow-[0_0_14px_rgba(255,42,133,0.65)]',
      danger:
        'rounded-full text-white border border-red-200 bg-gradient-to-b from-[#FFB4A2] via-[#FF2E00] to-[#990000]',
    }[variant];
    return (
      <button
        type="button"
        className={cn(
          'relative inline-flex items-center justify-center overflow-hidden transition-transform hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer',
          dim,
          v,
          className
        )}
        {...props}
      >
        {variant !== 'secondary' && (
          <span className="pointer-events-none absolute inset-x-1.5 top-[2px] h-[40%] rounded-full bg-gradient-to-b from-white/90 to-transparent" />
        )}
        <span className="relative z-10 flex items-center justify-center">{children}</span>
      </button>
    );
  }

  const v = {
    primary:
      'text-[#4A3208] bg-gradient-to-b from-[#FFE57F] via-[#FFC928] to-[#FFA800] border border-[#FFD966] shadow-[0_3.5px_0_0_#E08900,0_8px_16px_-4px_rgba(245,158,11,0.35),inset_0_2px_2px_rgba(255,255,255,0.85)]',
    secondary:
      'text-[#5C4018] bg-gradient-to-b from-white via-[#FFF9EC] to-[#F7E8C6] border border-[#EAD3A3] shadow-[0_3.5px_0_0_#DEC089,inset_0_2px_1px_#FFFFFF]',
    accent:
      'text-white bg-gradient-to-b from-[#7CD4A6] via-[#4FB383] to-[#348F64] border border-[#9AE6BE] shadow-[0_3.5px_0_0_#256E4B,inset_0_2px_2px_rgba(255,255,255,0.5)]',
    danger:
      'text-white bg-gradient-to-b from-[#FF9E9E] via-[#FF6E6E] to-[#E54848] border border-[#FFBDBD] shadow-[0_3.5px_0_0_#BA2F2F]',
  }[variant];

  return (
    <button
      type="button"
      className={cn(
        'inline-flex items-center justify-center rounded-full transition-all duration-150 cursor-pointer hover:-translate-y-0.5 active:translate-y-[2.5px] active:scale-95',
        dim,
        v,
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

/* ============================================================================
 * 2. MoltButtonGroup — Linked Segmented Action Bar / Winamp Transport Bar
 * ========================================================================== */
export interface MoltButtonGroupItem {
  id: string;
  label: React.ReactNode;
  onClick?: () => void;
  active?: boolean;
}

export function MoltButtonGroup({
  skin: skinOverride,
  items,
  className,
}: {
  skin?: MoltSkin;
  items: MoltButtonGroupItem[];
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

  if (skin === 'slop') {
    return (
      <div className={cn('inline-flex rounded-lg border border-slate-200 bg-white overflow-hidden divide-x divide-slate-200 shadow-sm', className)}>
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            onClick={it.onClick}
            className={cn(
              'px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer',
              it.active ? 'bg-indigo-50 text-indigo-600' : 'text-slate-700 hover:bg-slate-50'
            )}
          >
            {it.label}
          </button>
        ))}
      </div>
    );
  }

  if (skin === 'y2k') {
    return (
      <div className={cn('inline-flex p-1 bg-[#080C1E] border-2 border-t-[#0F172A] border-l-[#0F172A] border-r-[#64748B] border-b-[#94A3B8] gap-0.5', className)}>
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            onClick={it.onClick}
            style={{ fontFamily: "'Silkscreen', 'JetBrains Mono', monospace" }}
            className={cn(
              'px-3 py-1.5 text-[11px] font-bold uppercase transition-all cursor-pointer',
              it.active
                ? 'bg-gradient-to-b from-[#00F0FF] to-[#0077FF] text-[#04101E] border border-white shadow-[0_0_10px_rgba(0,240,255,0.6)]'
                : 'bg-gradient-to-b from-white via-[#CBD5E1] to-[#94A3B8] text-[#0F172A] border border-t-white border-l-white border-r-slate-700 border-b-slate-800 hover:brightness-105 active:translate-y-[1px]'
            )}
          >
            {it.label}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'inline-flex p-1 rounded-full bg-[#FAF0D7] border border-[#EAD096] shadow-[inset_0_2px_4px_rgba(175,125,35,0.12)] gap-1',
        className
      )}
    >
      {items.map((it) => (
        <button
          key={it.id}
          type="button"
          onClick={it.onClick}
          style={{ fontFamily: "'Fredoka', 'PingFang SC', system-ui, sans-serif" }}
          className={cn(
            'px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer',
            it.active
              ? 'bg-gradient-to-b from-[#FFE57F] via-[#FFC928] to-[#FFA800] text-[#4A3208] shadow-[0_2px_6px_rgba(240,160,10,0.32),inset_0_1px_1px_rgba(255,255,255,0.85)]'
              : 'text-[#7A5B2E] hover:text-[#4A3510] hover:bg-white/65 active:scale-95'
          )}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}

/* ============================================================================
 * 3. MoltDropdownMenu — Floating Interactive Context / Action Menu
 * ========================================================================== */
export interface MoltDropdownItem {
  id: string;
  label: string;
  shortcut?: string;
  icon?: React.ReactNode;
  danger?: boolean;
  onSelect?: () => void;
}

export function MoltDropdownMenu({
  skin: skinOverride,
  triggerLabel,
  items,
  className,
}: {
  skin?: MoltSkin;
  triggerLabel: React.ReactNode;
  items: MoltDropdownItem[];
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  return (
    <div ref={ref} className={cn('relative inline-block text-left', open && 'z-40', className)}>
      <button
        type="button"
        onClick={() => {
          playMoltSfx('jaw', skin);
          setOpen((o) => !o);
        }}
        className={cn(
          'inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer select-none',
          skin === 'naiwa' &&
            'pl-2 pr-2.5 rounded-full bg-gradient-to-b from-white to-[#FFF6DF] text-[#4A3510] border-2 border-[#ECCB78] shadow-[0_3.5px_0_0_#E5C16C,0_6px_14px_rgba(190,135,30,0.14)] hover:-translate-y-0.5',
          skin === 'y2k' &&
            'px-4 py-2 rounded-[2px] font-mono uppercase bg-gradient-to-b from-white via-[#D5DFEC] to-[#98A6BD] text-[#0D1326] border-2 border-t-white border-l-white border-r-[#475569] border-b-[#1E293B]',
          skin === 'slop' &&
            'px-4 py-2 rounded-lg bg-white text-slate-700 border border-slate-200 shadow-sm hover:bg-slate-50 font-medium'
        )}
      >
        {skin === 'naiwa' && <Naiwa3DToken size="sm" mood={open ? 'laugh' : 'deadpan'} />}
        <span>{triggerLabel}</span>
        {skin === 'naiwa' ? (
          <NaiwaMouthChevron open={open} />
        ) : (
          <span className={cn('transition-transform text-[10px]', open && 'rotate-180')}>▼</span>
        )}
      </button>

      {open && (
        <div
          className={cn(
            'absolute left-0 mt-2 w-56 z-50 overflow-hidden origin-top-left animate-molt-pop',
            skin === 'naiwa' &&
              'rounded-[22px] p-1.5 bg-[#FFFDF8] border-2 border-[#ECCB78] shadow-[0_18px_36px_-8px_rgba(200,140,20,0.28)]',
            skin === 'y2k' &&
              'rounded-[2px] p-1 bg-[#0C1126] border-2 border-t-white border-l-white border-r-[#334155] border-b-[#0F172A] shadow-[0_0_24px_rgba(0,240,255,0.35)]',
            skin === 'slop' &&
              'rounded-xl p-1 bg-white border border-slate-200 shadow-lg'
          )}
        >
          {items.map((it) => (
            <button
              key={it.id}
              type="button"
              onClick={() => {
                it.onSelect?.();
                setOpen(false);
              }}
              className={cn(
                'w-full flex items-center justify-between gap-2 px-3 py-2 text-xs transition-all cursor-pointer text-left',
                skin === 'naiwa' &&
                  cn(
                    'rounded-2xl font-bold',
                    it.danger
                      ? 'text-[#C93B3B] hover:bg-[#FFEAE6]'
                      : 'text-[#4A3510] hover:bg-[#FFF0B8]'
                  ),
                skin === 'y2k' &&
                  cn(
                    'font-mono',
                    it.danger
                      ? 'text-[#FF4D6D] hover:bg-[#FF2A85] hover:text-white'
                      : 'text-[#E2F1FF] hover:bg-[#00F0FF] hover:text-[#040B1A]'
                  ),
                skin === 'slop' &&
                  cn(
                    'rounded-lg font-medium',
                    it.danger
                      ? 'text-red-600 hover:bg-red-50'
                      : 'text-slate-700 hover:bg-slate-100'
                  )
              )}
            >
              <span className="inline-flex items-center gap-2">
                {it.icon}
                {it.label}
              </span>
              {it.shortcut && (
                <span className="text-[10px] opacity-60 font-mono">{it.shortcut}</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 4. MoltReactionButton — Belly Poke / Y2K Combo Particle Burst Counter
 * ========================================================================== */
export function MoltReactionButton({
  skin: skinOverride,
  initialCount = 128,
  label,
  className,
}: {
  skin?: MoltSkin;
  initialCount?: number;
  label?: string;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [count, setCount] = useState(initialCount);
  const [bursts, setBursts] = useState<{ id: number; text: string; x: number }[]>([]);

  const handlePoke = () => {
    playMoltSfx('duang', skin);
    setCount((c) => c + 1);
    const id = Date.now() + Math.random();
    const phrases =
      skin === 'y2k'
        ? ['+1 CYBER★', 'COOL!!', '2000⚡', 'MEGA!']
        : skin === 'slop'
        ? ['+1']
        : ['duang~ +1', '哈哈哈!', '软肚 +1', '酷酷!'];
    const text = phrases[Math.floor(Math.random() * phrases.length)];
    const x = Math.floor(Math.random() * 44) - 22;
    setBursts((prev) => [...prev.slice(-5), { id, text, x }]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 750);
  };

  return (
    <div className={cn('relative inline-block', className)}>
      {bursts.map((b) => (
        <span
          key={b.id}
          style={{ left: `calc(50% + ${b.x}px)` }}
          className="pointer-events-none select-none absolute -top-7 -translate-x-1/2 z-30"
        >
          <span
            className={cn(
              'block text-xs font-black whitespace-nowrap animate-bounce',
              skin === 'naiwa' && 'text-[#D97706] drop-shadow-[0_1px_0_#FFF]',
              skin === 'y2k' && 'text-[#CCFF00] font-mono drop-shadow-[0_0_6px_#00F0FF]',
              skin === 'slop' && 'text-indigo-600'
            )}
          >
            {b.text}
          </span>
        </span>
      ))}

      <button
        type="button"
        onClick={handlePoke}
        className={cn(
          'inline-flex items-center gap-2 px-4 py-2 text-xs font-bold select-none transition-all cursor-pointer',
          skin === 'naiwa' &&
            'rounded-full bg-gradient-to-b from-[#FFE57F] via-[#FFC928] to-[#FFA800] text-[#4A3208] border border-[#FFD966] shadow-[0_4px_0_0_#E08900,inset_0_1.5px_1px_rgba(255,255,255,0.85)] active:translate-y-[3px] active:scale-x-110 active:scale-y-90 active:shadow-none',
          skin === 'y2k' &&
            'rounded-full font-mono bg-gradient-to-b from-[#FF9CEE] via-[#FF2A85] to-[#7B00E0] text-white border border-pink-200 shadow-[0_0_16px_rgba(255,42,133,0.6)] active:scale-95',
          skin === 'slop' &&
            'rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
        )}
      >
        <span>{skin === 'y2k' ? '★ KUDOS' : skin === 'slop' ? '👍 Like' : (label || '戳肚肚连击')}</span>
        <span
          className={cn(
            'px-2 py-0.5 rounded-full text-[11px]',
            skin === 'naiwa' && 'bg-white/80 text-[#5C3D08]',
            skin === 'y2k' && 'bg-black/45 text-[#CCFF00]',
            skin === 'slop' && 'bg-slate-100 text-slate-600'
          )}
        >
          {count}
        </span>
      </button>
    </div>
  );
}

/* ============================================================================
 * 5. MoltKbd — 3D Soft Pudding Keycap / Retro IBM-Y2K Beveled Keycap
 * ========================================================================== */
export function MoltKbd({
  skin: skinOverride,
  children,
  className,
}: {
  skin?: MoltSkin;
  children: React.ReactNode;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

  if (skin === 'slop') {
    return (
      <kbd
        className={cn(
          'inline-flex items-center justify-center px-1.5 py-0.5 text-[11px] font-mono text-slate-600 bg-slate-100 border border-slate-200 rounded',
          className
        )}
      >
        {children}
      </kbd>
    );
  }

  if (skin === 'y2k') {
    return (
      <kbd
        className={cn(
          'inline-flex items-center justify-center min-w-[24px] px-1.5 py-0.5 text-[11px] font-mono font-bold text-[#0F172A] bg-gradient-to-b from-white via-[#E2E8F0] to-[#94A3B8] border-2 border-t-white border-l-white border-r-[#475569] border-b-[#1E293B] rounded-[2px] shadow-[0_2px_0_#020617]',
          className
        )}
      >
        {children}
      </kbd>
    );
  }

  return (
    <kbd
      className={cn(
        'inline-flex items-center justify-center min-w-[26px] px-2 py-0.5 text-[11px] font-mono font-bold text-[#5C4014] rounded-lg',
        'bg-gradient-to-b from-white via-[#FFF9E8] to-[#F7E5B8] border border-[#E6CA8A]',
        'shadow-[0_2.5px_0_0_#D8B772,inset_0_1px_0_#FFFFFF]',
        className
      )}
    >
      {children}
    </kbd>
  );
}

/* ============================================================================
 * 6. MoltCodeBlock — Themed Code Viewer with Header Bar & Copy Button
 * ========================================================================== */
export function MoltCodeBlock({
  skin: skinOverride,
  code,
  language = 'tsx',
  filename,
  className,
}: {
  skin?: MoltSkin;
  code: string;
  language?: string;
  filename?: string;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [copied, setCopied] = useState(false);

  const onCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div
      className={cn(
        'overflow-hidden text-xs font-mono',
        skin === 'naiwa' &&
          'rounded-[22px] bg-[#36260E] text-[#FFF7DF] border border-[#6E4F1D]/45 shadow-[0_10px_24px_-6px_rgba(92,64,20,0.28)]',
        skin === 'y2k' &&
          'rounded-[2px] bg-[#040714] text-[#00F0FF] border-2 border-t-[#CBD5E1] border-l-[#CBD5E1] border-r-[#1E293B] border-b-[#0F172A] shadow-[0_0_18px_rgba(0,240,255,0.2)]',
        skin === 'slop' && 'rounded-xl bg-slate-900 text-slate-100 border border-slate-800'
      )}
    >
      <div
        className={cn(
          'flex items-center justify-between px-3.5 py-2 border-b text-[11px]',
          skin === 'naiwa' && 'bg-[#473212] border-[#61451B] text-[#F5D993]',
          skin === 'y2k' && 'bg-gradient-to-r from-[#0D1B3E] to-[#260D3E] border-[#1E2D5E] text-[#CCFF00]',
          skin === 'slop' && 'bg-slate-800/80 border-slate-700 text-slate-400'
        )}
      >
        <div className="flex items-center gap-2">
          {skin === 'naiwa' && (
            <span className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF8A80]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFD54F]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#69F0AE]" />
            </span>
          )}
          <span className="font-bold">{filename || `snippet.${language}`}</span>
        </div>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
        >
          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? '已复制' : 'Copy'}</span>
        </button>
      </div>
      <pre className={cn('p-4 overflow-x-auto leading-relaxed m-0', className)}>
        <code>{code}</code>
      </pre>
    </div>
  );
}
