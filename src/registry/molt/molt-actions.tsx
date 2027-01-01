import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { playMoltSfx } from './sfx';
import { NaiwaBellyBoxFrame, NaiwaBodyButtonFrame } from './naiwa-frames';

/* ============================================================================
 * 1. MoltIconButton — Built directly on Naiwa's 3D Bald Head / 5-Finger Coal Palm / `×` Butt!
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
  onClick,
  children,
  ...props
}: MoltIconButtonProps) {
  const skin = useMoltSkin(skinOverride);
  const dim = { sm: 'w-9 h-9 text-xs', md: 'w-12 h-12 text-sm', lg: 'w-14 h-14 text-base' }[size];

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
        onClick={onClick}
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
        'rounded-full text-white border border-pink-200 bg-gradient-to-b from-[#FF9CEE] via-[#FF2A85] to-[#7B00E0] shadow-[0_0_14px_rgba(0,240,255,0.65)]',
      danger:
        'rounded-full text-white border border-red-200 bg-gradient-to-b from-[#FFB4A2] via-[#FF2E00] to-[#990000]',
    }[variant];
    return (
      <button
        type="button"
        onClick={onClick}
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

  // 100% 3D Body-Built Icon Button: Icon sits directly on Naiwa's 3D Coal Palm, 3D Round Head, or 3D Twin Cheeks!
  const bodySprite = {
    primary: '/assets/ui-knob-head.png',
    secondary: '/assets/ui-five-finger-palm.png',
    accent: '/assets/ui-donut-ring-body.png',
    danger: '/assets/ui-twin-butt-cheeks.png',
  }[variant];

  return (
    <button
      type="button"
      onClick={(e) => {
        playMoltSfx('pop', skin);
        onClick?.(e);
      }}
      className={cn(
        'group relative inline-flex items-center justify-center bg-transparent border-0 p-0 cursor-pointer select-none transition-transform duration-150 hover:scale-105 active:scale-90 focus:outline-none',
        dim,
        className
      )}
      {...props}
    >
      <img
        src={bodySprite}
        alt=""
        aria-hidden="true"
        className="w-full h-full object-contain block pointer-events-none drop-shadow-[0_6px_10px_rgba(115,76,18,0.28)]"
      />
      <span className="absolute inset-0 flex items-center justify-center z-10">
        <span className="p-1 rounded-full bg-[#FAF2DF]/90 text-[#3D290C] shadow-sm flex items-center justify-center">
          {children}
        </span>
      </span>
    </button>
  );
}

/* ============================================================================
 * 2. MoltButtonGroup — Twin Coal-Paws Stretching a Segmented 3D Belly Strip!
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

  // 100% 3D Coal-Paw Belly-Stretch Segmented Bar!
  return (
    <div className={cn('inline-flex items-center h-12 select-none drop-shadow-[0_6px_12px_rgba(115,76,18,0.22)]', className)}>
      <img
        src="/assets/ui-paw-cap-left.png"
        alt=""
        aria-hidden="true"
        className="h-full w-auto shrink-0 block pointer-events-none z-10"
      />
      <div
        style={{
          backgroundImage: 'url(/assets/ui-paw-belly-mid.png)',
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
        }}
        className="h-full -mx-[2px] px-1.5 inline-flex items-center gap-1"
      >
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            onClick={() => {
              playMoltSfx('pop', skin);
              it.onClick?.();
            }}
            className={cn(
              'px-3 py-1 rounded-lg text-xs font-black transition-all cursor-pointer whitespace-nowrap',
              it.active
                ? 'bg-[#4E3922] text-[#FAF2DF] shadow-sm scale-[1.03]'
                : 'text-[#5C4324] hover:text-[#2E1F10] hover:bg-[#E8D8B8]/55'
            )}
          >
            {it.label}
          </button>
        ))}
      </div>
      <img
        src="/assets/ui-paw-cap-left.png"
        alt=""
        aria-hidden="true"
        className="h-full w-auto shrink-0 block pointer-events-none scale-x-[-1] z-10"
      />
    </div>
  );
}

/* ============================================================================
 * 3. MoltDropdownMenu — 3D Body Trigger + 3D Dislocated Jaw Mouth Dropdown!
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
      {skin === 'naiwa' ? (
        <button
          type="button"
          onClick={() => {
            playMoltSfx('jaw', skin);
            setOpen((o) => !o);
          }}
          className="bg-transparent border-0 p-0 cursor-pointer select-none transition-transform hover:-translate-y-0.5 active:scale-95 focus:outline-none"
        >
          <NaiwaBodyButtonFrame variant="secondary" size="sm">
            <span>{triggerLabel}</span>
            <span className={cn('text-[10px] transition-transform', open && 'rotate-180')}>▼</span>
          </NaiwaBodyButtonFrame>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => {
            playMoltSfx('jaw', skin);
            setOpen((o) => !o);
          }}
          className={cn(
            'inline-flex items-center gap-2 text-xs font-bold transition-all cursor-pointer select-none',
            skin === 'y2k' &&
              'px-4 py-2 rounded-[2px] font-mono uppercase bg-gradient-to-b from-white via-[#D5DFEC] to-[#98A6BD] text-[#0D1326] border-2 border-t-white border-l-white border-r-[#475569] border-b-[#1E293B]',
            skin === 'slop' &&
              'px-4 py-2 rounded-lg bg-white text-slate-700 border border-slate-200 shadow-sm hover:bg-slate-50 font-medium'
          )}
        >
          <span>{triggerLabel}</span>
          <span className={cn('transition-transform text-[10px]', open && 'rotate-180')}>▼</span>
        </button>
      )}

      {open &&
        (skin === 'naiwa' ? (
          /* 3D Dislocated Naiwa Mouth Dropdown: Upper Teeth -> Throat Cavity -> Coal-Hands Lower Jaw! */
          <div className="absolute left-0 mt-1.5 w-60 z-50 origin-top-left animate-molt-pop drop-shadow-[0_18px_32px_rgba(90,55,10,0.38)]">
            <img
              src="/assets/ui-jaw-top.png"
              alt=""
              aria-hidden="true"
              className="w-full h-auto block pointer-events-none select-none"
            />
            <div className="mx-[7.5%] -my-[1px] bg-[#2D1412] border-x-[6px] border-[#E09B18] p-2 space-y-1">
              {items.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => {
                    playMoltSfx('pop', skin);
                    it.onSelect?.();
                    setOpen(false);
                  }}
                  className={cn(
                    'w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer text-left',
                    it.danger
                      ? 'bg-[#FCE8E4] text-[#9E2416] hover:bg-[#FAD2CA]'
                      : 'bg-[#FAF2DF] text-[#3D290C] hover:bg-[#FFE38E]'
                  )}
                >
                  <span className="inline-flex items-center gap-2">
                    {it.icon}
                    {it.label}
                  </span>
                  {it.shortcut && (
                    <span className="text-[10px] opacity-65 font-mono">{it.shortcut}</span>
                  )}
                </button>
              ))}
            </div>
            <img
              src="/assets/ui-jaw-bottom.png"
              alt=""
              aria-hidden="true"
              className="w-full h-auto block pointer-events-none select-none"
            />
          </div>
        ) : (
          <div
            className={cn(
              'absolute left-0 mt-2 w-56 z-50 overflow-hidden origin-top-left animate-molt-pop',
              skin === 'y2k' &&
                'rounded-[2px] p-1 bg-[#0C1126] border-2 border-t-white border-l-white border-r-[#334155] border-b-[#0F172A] shadow-[0_0_24px_rgba(0,240,255,0.35)]',
              skin === 'slop' && 'rounded-xl p-1 bg-white border border-slate-200 shadow-lg'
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
                      it.danger ? 'text-red-600 hover:bg-red-50' : 'text-slate-700 hover:bg-slate-100'
                    )
                )}
              >
                <span className="inline-flex items-center gap-2">
                  {it.icon}
                  {it.label}
                </span>
                {it.shortcut && <span className="text-[10px] opacity-60 font-mono">{it.shortcut}</span>}
              </button>
            ))}
          </div>
        ))}
    </div>
  );
}

/* ============================================================================
 * 4. MoltReactionButton — 3D Belly-Navel Poke Counter (`ui-navel-portal.png`)!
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
        : ['肚脐 +1', '◉_o 震颤!', '软肚 +1', '噗叽!'];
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
              skin === 'naiwa' && 'text-[#8C4A08] drop-shadow-[0_1px_0_#FFF]',
              skin === 'y2k' && 'text-[#CCFF00] font-mono drop-shadow-[0_0_6px_#00F0FF]',
              skin === 'slop' && 'text-indigo-600'
            )}
          >
            {b.text}
          </span>
        </span>
      ))}

      {skin === 'naiwa' ? (
        <button
          type="button"
          onClick={handlePoke}
          className="group relative inline-flex items-center gap-2 bg-transparent border-0 p-0 cursor-pointer select-none transition-transform active:scale-x-110 active:scale-y-90 focus:outline-none"
        >
          <div className="relative w-16 h-12 shrink-0">
            <img
              src="/assets/ui-navel-portal.png"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-contain drop-shadow-[0_6px_10px_rgba(120,78,16,0.28)]"
            />
          </div>
          <NaiwaBodyButtonFrame variant="primary" size="sm" className="-ml-4">
            <span>{label || '戳肚脐连击'}</span>
            <span className="px-1.5 py-0.2 rounded bg-[#4E3922] text-[#FAF2DF] text-[10px]">
              {count}
            </span>
          </NaiwaBodyButtonFrame>
        </button>
      ) : (
        <button
          type="button"
          onClick={handlePoke}
          className={cn(
            'inline-flex items-center gap-2 px-4 py-2 text-xs font-bold select-none transition-all cursor-pointer',
            skin === 'y2k' &&
              'rounded-full font-mono bg-gradient-to-b from-[#FF9CEE] via-[#FF2A85] to-[#7B00E0] text-white border border-pink-200 shadow-[0_0_16px_rgba(255,42,133,0.6)] active:scale-95',
            skin === 'slop' &&
              'rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
          )}
        >
          <span>{skin === 'y2k' ? '★ KUDOS' : '👍 Like'}</span>
          <span
            className={cn(
              'px-2 py-0.5 rounded-full text-[11px]',
              skin === 'y2k' ? 'bg-black/45 text-[#CCFF00]' : 'bg-slate-100 text-slate-600'
            )}
          >
            {count}
          </span>
        </button>
      )}
    </div>
  );
}

/* ============================================================================
 * 5. MoltKbd — Every Keycap IS a 3D Square Tofu-Cube Naiwa Body (`ui-tofu-cube.png`)!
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

  // 3D Square Tofu-Cube Naiwa Keycap! Key label sits directly on its matte cream belly!
  return (
    <kbd
      className={cn(
        'relative inline-flex items-center justify-center w-9 h-9 select-none align-middle',
        className
      )}
    >
      <img
        src="/assets/ui-tofu-cube.png"
        alt=""
        aria-hidden="true"
        className="w-full h-full object-contain block pointer-events-none drop-shadow-[0_4px_6px_rgba(115,76,18,0.28)]"
      />
      <span className="absolute top-[48%] inset-x-1 text-center text-[10px] font-mono font-black text-[#3D290C] leading-none">
        {children}
      </span>
    </kbd>
  );
}

/* ============================================================================
 * 6. MoltCodeBlock — Framed inside Naiwa's 3D Swallowed-Torso Coal-Mine Cavity!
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

  if (skin === 'naiwa') {
    return (
      <NaiwaBellyBoxFrame showHead showFeet darkCavity className="text-xs font-mono">
        <div className="flex items-center justify-between px-3.5 py-2 bg-[#332414] border-b border-[#523B22] text-[11px] text-[#EBD6AC]">
          <div className="flex items-center gap-2">
            <img src="/assets/ui-knob-head.png" alt="" className="w-4 h-4 object-contain" />
            <span className="font-bold">{filename || `snippet.${language}`}</span>
          </div>
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#4E3922] hover:bg-[#664B2D] text-[#FAF2DF] font-bold transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? '已塞入剪贴板' : 'Copy'}</span>
          </button>
        </div>
        <pre className={cn('p-4 overflow-x-auto leading-relaxed m-0 text-[#FAF2DF]', className)}>
          <code>{code}</code>
        </pre>
      </NaiwaBellyBoxFrame>
    );
  }

  return (
    <div
      className={cn(
        'overflow-hidden text-xs font-mono',
        skin === 'y2k' &&
          'rounded-[2px] bg-[#040714] text-[#00F0FF] border-2 border-t-[#CBD5E1] border-l-[#CBD5E1] border-r-[#1E293B] border-b-[#0F172A] shadow-[0_0_18px_rgba(0,240,255,0.2)]',
        skin === 'slop' && 'rounded-xl bg-slate-900 text-slate-100 border border-slate-800'
      )}
    >
      <div
        className={cn(
          'flex items-center justify-between px-3.5 py-2 border-b text-[11px]',
          skin === 'y2k' && 'bg-gradient-to-r from-[#0D1B3E] to-[#260D3E] border-[#1E2D5E] text-[#CCFF00]',
          skin === 'slop' && 'bg-slate-800/80 border-slate-700 text-slate-400'
        )}
      >
        <span className="font-bold">{filename || `snippet.${language}`}</span>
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
