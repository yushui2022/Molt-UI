import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronRight, Search, Sparkles, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { playMoltSfx } from './sfx';

/* ============================================================================
 * Shared 3D Soft-Clay Naiwa Micro-Tokens
 * - ToastedPawSvg: Naiwa's signature smoky dark-brown gradient 3-finger paw clasping a rim
 * - Naiwa3DToken (MiniNaiwaFace): Real 3D soft-clay rendered Naiwa sprite medallion
 *   replacing flat 2D CSS stick-faces so every capsule/button/dropdown matches 3D sprites!
 * ========================================================================== */
export function ToastedPawSvg({
  side,
  className,
}: {
  side: 'left' | 'right';
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 22 28"
      fill="none"
      aria-hidden="true"
      className={cn(
        'w-4 h-5 shrink-0 pointer-events-none select-none',
        side === 'right' && 'scale-x-[-1]',
        className
      )}
    >
      <defs>
        <linearGradient
          id={`pawGrad-${side}`}
          x1="0"
          y1="0"
          x2="22"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#9C7A54" />
          <stop offset="55%" stopColor="#6B5035" />
          <stop offset="100%" stopColor="#4A3520" />
        </linearGradient>
      </defs>
      <rect x="1" y="2" width="15" height="7" rx="3.5" fill={`url(#pawGrad-${side})`} />
      <rect x="2" y="10.5" width="17" height="7" rx="3.5" fill={`url(#pawGrad-${side})`} />
      <rect x="1" y="19" width="14" height="7" rx="3.5" fill={`url(#pawGrad-${side})`} />
      <circle cx="12" cy="5.5" r="1.1" fill="#FFF" fillOpacity="0.28" />
      <circle cx="14" cy="14" r="1.1" fill="#FFF" fillOpacity="0.28" />
    </svg>
  );
}

export type MiniFaceMood = 'deadpan' | 'laugh' | 'scholar' | 'startled' | 'dizzy';

const MOOD_3D_SPRITE: Record<MiniFaceMood, { src: string; scaleClass: string }> = {
  deadpan: { src: '/assets/ui-knob-head.png', scaleClass: 'scale-[1.08]' },
  laugh: { src: '/assets/naiwa-chaos.png', scaleClass: 'scale-[1.35] translate-y-[18%]' },
  scholar: { src: '/assets/naiwa-scholar.png', scaleClass: 'scale-[1.38] translate-y-[18%]' },
  startled: { src: '/assets/ui-awooga-eyes.png', scaleClass: 'scale-[1.22] translate-y-[8%]' },
  dizzy: { src: '/assets/ui-ouroboros-spinner.png', scaleClass: 'scale-[1.08]' },
};

export function Naiwa3DToken({
  mood = 'deadpan',
  lookX = 0,
  lookY = 0,
  size = 'md',
  className,
}: {
  mood?: MiniFaceMood;
  lookX?: number;
  lookY?: number;
  size?: 'sm' | 'md';
  className?: string;
}) {
  const isSm = size === 'sm';
  const sprite = MOOD_3D_SPRITE[mood];

  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative inline-flex items-center justify-center shrink-0 select-none rounded-full overflow-hidden',
        'bg-gradient-to-b from-[#FFF3BE] via-[#FFD764] to-[#F5AA12]',
        'border border-white/80 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.9),0_2px_6px_rgba(180,110,0,0.28)]',
        isSm ? 'w-6 h-6' : 'w-8 h-8',
        className
      )}
    >
      <img
        src={sprite.src}
        alt=""
        style={
          lookX !== 0 || lookY !== 0
            ? {
                transform: `translate(${lookX * 0.8}px, ${lookY * 0.8}px) rotate(${lookX * 3.5}deg)`,
              }
            : undefined
        }
        className={cn(
          'w-full h-full object-contain pointer-events-none transition-transform duration-100',
          sprite.scaleClass,
          mood === 'dizzy' && 'animate-spin'
        )}
      />
    </span>
  );
}

/* Mouth-Chevron Indicator for Naiwa Dropdowns */
export function NaiwaMouthChevron({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex items-center justify-center w-6 h-6 rounded-full transition-all duration-200 shrink-0',
        'bg-gradient-to-b from-[#FFE57F] to-[#FFB300] shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),0_1.5px_3px_rgba(180,115,10,0.2)]'
      )}
    >
      {open ? (
        <span className="w-3.5 h-2.5 rounded-b-full rounded-t-[2px] bg-[#4A1C17] flex flex-col items-center justify-between overflow-hidden animate-molt-wiggle">
          <span className="w-2.5 h-[2px] bg-white" />
          <span className="w-2 h-1 rounded-t-full bg-[#E56B6B]" />
        </span>
      ) : (
        <svg
          viewBox="0 0 14 10"
          className="w-3 h-2.5 stroke-[#4A3208]"
          fill="none"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <path d="M2.5 3.5 L7 7.5 L11.5 3.5" />
        </svg>
      )}
    </span>
  );
}

/* ============================================================================
 * CAPSULE 1: NaiwaDynamicCapsule — Expandable "Naiwa Dynamic Island" Pill
 * ========================================================================== */
export function NaiwaDynamicCapsule({
  skin: skinOverride,
  collapsedText = '奶肚后台编译中 · 98%',
  expandedTitle = '构建成功！0% 紫蓝塑料残留',
  expandedSub = '耗时 420ms · 已注入 3D 蛋黄软胶与挖煤爪令牌',
  actionLabel = '立即预览',
  onAction,
  className,
}: {
  skin?: MoltSkin;
  collapsedText?: string;
  expandedTitle?: string;
  expandedSub?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [expanded, setExpanded] = useState(false);

  if (skin === 'y2k') {
    return (
      <div
        onClick={() => setExpanded((e) => !e)}
        className={cn(
          'inline-flex flex-col cursor-pointer select-none transition-all font-mono border-2 border-[#00F0FF] bg-[#060B1E] text-[#00F0FF] shadow-[0_0_18px_rgba(0,240,255,0.4)]',
          expanded ? 'rounded-[4px] p-3.5 w-full max-w-sm' : 'rounded-full px-4 py-1.5',
          className
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-bold">● {expanded ? expandedTitle : collapsedText}</span>
          <span className="text-[10px] text-[#CCFF00]">{expanded ? '[-]' : '[+]'}</span>
        </div>
        {expanded && <p className="text-[11px] text-slate-300 mt-1.5">{expandedSub}</p>}
      </div>
    );
  }

  return (
    <div
      onClick={() => {
        playMoltSfx(expanded ? 'pop' : 'duang', skin);
        setExpanded((e) => !e);
      }}
      className={cn(
        'relative inline-flex flex-col cursor-pointer select-none transition-all duration-200',
        skin === 'naiwa'
          ? cn(
              'bg-gradient-to-b from-[#FFE680] via-[#FFCA2C] to-[#F5A800] text-[#4A3208] border border-[#FFD966]',
              'shadow-[0_8px_22px_-4px_rgba(235,155,10,0.38),inset_0_2px_2px_rgba(255,255,255,0.9)]',
              expanded
                ? 'rounded-[28px] p-3.5 w-full max-w-md'
                : 'rounded-full p-1.5 pr-4 hover:-translate-y-0.5'
            )
          : cn(
              'bg-slate-900 text-white',
              expanded ? 'rounded-2xl p-3.5 w-full max-w-md' : 'rounded-full px-3.5 py-1.5'
            ),
        className
      )}
      title="点击展开/收起奶娃灵动胶囊"
    >
      <div className="flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <Naiwa3DToken mood={expanded ? 'laugh' : 'deadpan'} size={expanded ? 'md' : 'sm'} />
          <span
            className={cn(
              'text-xs font-bold truncate',
              skin === 'naiwa' &&
                !expanded &&
                'px-3 py-1 rounded-full bg-[#FFFDF7] text-[#4A3510] shadow-inner'
            )}
          >
            {expanded ? expandedTitle : collapsedText}
          </span>
        </div>
        <span
          className={cn(
            'w-2.5 h-2.5 rounded-full shrink-0',
            skin === 'naiwa'
              ? 'bg-[#3B9B6C] shadow-[0_0_0_3px_rgba(59,155,108,0.25)]'
              : 'bg-emerald-400'
          )}
        />
      </div>

      {expanded && (
        <div
          className={cn(
            'mt-2.5 flex items-center justify-between gap-3 animate-molt-pop',
            skin === 'naiwa'
              ? 'px-3.5 py-2.5 rounded-2xl bg-[#FFFDF8] text-[#5C4014] shadow-inner'
              : 'pt-2.5 border-t border-white/15'
          )}
        >
          <span className="text-xs opacity-85">{expandedSub}</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              playMoltSfx('laugh', skin);
              onAction?.();
              setExpanded(false);
            }}
            className={cn(
              'shrink-0 px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition-transform active:scale-95',
              skin === 'naiwa'
                ? 'bg-gradient-to-b from-[#7CD4A6] to-[#3B9B6C] text-white shadow-sm'
                : 'bg-indigo-500 text-white'
            )}
          >
            {actionLabel}
          </button>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * CAPSULE 2: NaiwaFilterCapsules — Selectable Multi-Mood 3D Filter Pill Bar
 * ========================================================================== */
export interface NaiwaFilterCapsuleItem {
  id: string;
  label: string;
  count?: number;
}

export function NaiwaFilterCapsules({
  skin: skinOverride,
  items,
  selectedIds,
  onToggle,
  className,
}: {
  skin?: MoltSkin;
  items: NaiwaFilterCapsuleItem[];
  selectedIds: string[];
  onToggle: (id: string) => void;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {items.map((it) => {
        const active = selectedIds.includes(it.id);
        return (
          <button
            key={it.id}
            type="button"
            onClick={() => {
              playMoltSfx('pop', skin);
              onToggle(it.id);
            }}
            className={cn(
              'group relative inline-flex items-center gap-2 pl-1.5 pr-3 py-1 text-xs font-bold cursor-pointer select-none transition-all duration-150',
              skin === 'naiwa' &&
                (active
                  ? 'rounded-full bg-gradient-to-b from-[#FFE57F] via-[#FFC928] to-[#FFA800] text-[#4A3208] border border-[#F5BC22] shadow-[0_3.5px_0_0_#E08900,0_8px_16px_-4px_rgba(240,155,10,0.35),inset_0_1.5px_1px_rgba(255,255,255,0.85)] -translate-y-0.5'
                  : 'rounded-full bg-[#FFFDF8] text-[#6E5023] border border-[#EAD096] shadow-[0_2px_0_0_#E5C883] hover:bg-[#FFF7DC]'),
              skin === 'y2k' &&
                cn(
                  'rounded-full font-mono border px-3 py-1.5',
                  active
                    ? 'bg-gradient-to-b from-[#9BF8FF] via-[#00E5FF] to-[#0088FF] text-[#03101C] border-white shadow-[0_0_12px_#00F0FF]'
                    : 'bg-[#090F26] text-slate-300 border-[#283A75]'
                ),
              skin === 'slop' &&
                cn(
                  'rounded-full border font-medium px-3 py-1.5',
                  active
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-600 border-slate-200'
                )
            )}
          >
            {skin === 'naiwa' && <Naiwa3DToken size="sm" mood={active ? 'laugh' : 'deadpan'} />}
            <span>{it.label}</span>
            {typeof it.count === 'number' && (
              <span
                className={cn(
                  'px-1.5 py-0.2 rounded-full text-[10px]',
                  skin === 'naiwa'
                    ? active
                      ? 'bg-[#FFFDF7] text-[#5C3D08]'
                      : 'bg-[#FAF0D7] text-[#8C6D3F]'
                    : 'bg-black/20'
                )}
              >
                {it.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * CAPSULE 3: NaiwaStepperCapsule — Toasted-Paw Number Stepper Pill [- 2 +]
 * ========================================================================== */
export function NaiwaStepperCapsule({
  skin: skinOverride,
  value,
  min = 0,
  max = 99,
  unit = '份',
  onChange,
  className,
}: {
  skin?: MoltSkin;
  value: number;
  min?: number;
  max?: number;
  unit?: string;
  onChange: (next: number) => void;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [bouncing, setBouncing] = useState(false);

  const step = (delta: number) => {
    const next = Math.max(min, Math.min(max, value + delta));
    if (next !== value) {
      playMoltSfx('pop', skin);
      onChange(next);
      setBouncing(true);
      setTimeout(() => setBouncing(false), 150);
    }
  };

  if (skin !== 'naiwa') {
    return (
      <div
        className={cn(
          'inline-flex items-center overflow-hidden',
          skin === 'y2k'
            ? 'rounded-[2px] border-2 border-[#00F0FF] bg-[#060A1C] font-mono text-xs text-[#CCFF00]'
            : 'rounded-full border border-slate-200 bg-white text-xs text-slate-800',
          className
        )}
      >
        <button
          type="button"
          onClick={() => step(-1)}
          className="px-3 py-1.5 hover:bg-white/10 cursor-pointer font-bold"
        >
          -
        </button>
        <span className="px-3.5 py-1.5 font-bold">
          {value} {unit}
        </span>
        <button
          type="button"
          onClick={() => step(1)}
          className="px-3 py-1.5 hover:bg-white/10 cursor-pointer font-bold"
        >
          +
        </button>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'inline-flex items-center p-1 rounded-full select-none',
        'bg-gradient-to-b from-[#FFE680] via-[#FFC928] to-[#F5A800]',
        'border border-[#F5C238] shadow-[0_4px_0_0_#E08900,inset_0_1.5px_1px_rgba(255,255,255,0.85)]',
        className
      )}
    >
      <button
        type="button"
        disabled={value <= min}
        onClick={() => step(-1)}
        className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-black text-[#FFF8E7] bg-gradient-to-r from-[#543E28] via-[#6E5236] to-[#8C6A46] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)] hover:brightness-110 active:scale-90 disabled:opacity-40 cursor-pointer transition-all"
        title="挖煤左爪 -1"
      >
        −
      </button>

      <div
        className={cn(
          'mx-1.5 px-4 py-1 rounded-full bg-[#FFFDF8] text-[#4A3510] font-black text-xs shadow-inner min-w-[68px] text-center transition-transform duration-150',
          bouncing && 'scale-x-110 scale-y-90'
        )}
      >
        {value} <span className="font-bold opacity-70">{unit}</span>
      </div>

      <button
        type="button"
        disabled={value >= max}
        onClick={() => step(1)}
        className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-black text-[#FFF8E7] bg-gradient-to-l from-[#543E28] via-[#6E5236] to-[#8C6A46] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)] hover:brightness-110 active:scale-90 disabled:opacity-40 cursor-pointer transition-all"
        title="挖煤右爪 +1"
      >
        +
      </button>
    </div>
  );
}

/* ============================================================================
 * CAPSULE 4: NaiwaStatusCapsule — 5-Mood 3D Naiwa Status Pill Badge
 * ========================================================================== */
export function NaiwaStatusCapsule({
  skin: skinOverride,
  status = 'success',
  label,
  className,
}: {
  skin?: MoltSkin;
  status?: 'idle' | 'thinking' | 'success' | 'warning' | 'error';
  label: string;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

  const moodMap: Record<typeof status, MiniFaceMood> = {
    idle: 'deadpan',
    thinking: 'scholar',
    success: 'laugh',
    warning: 'startled',
    error: 'dizzy',
  };

  if (skin !== 'naiwa') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold',
          skin === 'y2k'
            ? 'rounded-[2px] bg-[#0B132B] border border-[#00F0FF] text-[#CCFF00] font-mono'
            : 'rounded-full bg-slate-100 text-slate-700 font-medium',
          className
        )}
      >
        <span>●</span>
        <span>{label}</span>
      </span>
    );
  }

  const pillStyles = {
    idle: 'from-[#FFFDF8] to-[#FAF0D4] border-[#E8CE8E] text-[#5C4014]',
    thinking: 'from-[#FFF7D6] to-[#FFE79E] border-[#F0C85B] text-[#5C3D08]',
    success: 'from-[#E8F9EF] to-[#D0F1DF] border-[#9AD8B5] text-[#1B5E3A]',
    warning: 'from-[#FFF1D6] to-[#FFDF9E] border-[#F2B84B] text-[#6E3F06]',
    error: 'from-[#FFECE8] to-[#FFD5CC] border-[#F5A89A] text-[#7D2216]',
  }[status];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 pl-1 pr-3.5 py-1 rounded-full bg-gradient-to-b border text-xs font-bold shadow-[0_3px_8px_rgba(185,135,25,0.12),inset_0_1px_0_#FFF] select-none',
        pillStyles,
        className
      )}
    >
      <Naiwa3DToken size="sm" mood={moodMap[status]} />
      <span>{label}</span>
    </span>
  );
}

/* ============================================================================
 * BUTTON 1: NaiwaBellyButton — Cream-Belly Core + Toasted-Paw Clasps Button!
 * ========================================================================== */
export function NaiwaBellyButton({
  skin: skinOverride,
  tone = 'gold',
  size = 'md',
  withPaws = true,
  className,
  onClick,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  skin?: MoltSkin;
  tone?: 'gold' | 'jade' | 'blush';
  size?: 'sm' | 'md' | 'lg';
  withPaws?: boolean;
}) {
  const skin = useMoltSkin(skinOverride);

  const outerPad = {
    sm: 'p-1 text-xs',
    md: 'p-1.5 text-sm',
    lg: 'p-2 text-base',
  }[size];

  const bellyPad = {
    sm: 'px-3.5 py-1',
    md: 'px-5 py-1.5',
    lg: 'px-7 py-2',
  }[size];

  if (skin !== 'naiwa') {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(
          'inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold cursor-pointer transition-all',
          skin === 'y2k'
            ? 'rounded-full bg-gradient-to-b from-[#9BF8FF] via-[#00E5FF] to-[#0088FF] text-[#03101C] border border-white shadow-[0_0_18px_rgba(0,240,255,0.65)] font-mono uppercase'
            : 'rounded-lg bg-indigo-600 text-white font-medium',
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }

  const outerTone = {
    gold: 'from-[#FFE680] via-[#FFC928] to-[#F5A300] border-[#F5BF2B] shadow-[0_5px_0_0_#DB8600,0_12px_22px_-4px_rgba(240,155,10,0.42),inset_0_2px_2px_rgba(255,255,255,0.9)]',
    jade: 'from-[#85D9AF] via-[#52B786] to-[#359164] border-[#76CE9F] shadow-[0_5px_0_0_#246E4A,0_12px_22px_-4px_rgba(53,145,100,0.38),inset_0_2px_2px_rgba(255,255,255,0.65)]',
    blush:
      'from-[#FFA8A8] via-[#FF7575] to-[#E34B4B] border-[#FF9999] shadow-[0_5px_0_0_#B83030,0_12px_22px_-4px_rgba(227,75,75,0.35),inset_0_2px_2px_rgba(255,255,255,0.65)]',
  }[tone];

  return (
    <button
      type="button"
      onClick={(e) => {
        playMoltSfx('duang', skin);
        onClick?.(e);
      }}
      style={{ fontFamily: "'Fredoka', 'PingFang SC', system-ui, sans-serif" }}
      className={cn(
        'group relative inline-flex items-center justify-center rounded-full bg-gradient-to-b border select-none cursor-pointer',
        'hover:-translate-y-0.5 active:translate-y-[4px] active:scale-x-[1.05] active:scale-y-[0.92] active:shadow-none',
        'transition-all duration-150 ease-out',
        outerPad,
        outerTone,
        className
      )}
      {...props}
    >
      {withPaws && (
        <ToastedPawSvg
          side="left"
          className="-mr-1.5 z-20 transition-transform duration-150 group-hover:translate-x-0.5"
        />
      )}

      <span
        className={cn(
          'relative z-10 inline-flex items-center gap-2 rounded-full font-black text-[#4A3208]',
          'bg-gradient-to-b from-[#FFFFFF] via-[#FFFBF0] to-[#F7E8C6]',
          'shadow-[inset_0_2px_3px_#FFFFFF,0_1px_3px_rgba(160,105,10,0.22)]',
          bellyPad
        )}
      >
        {children}
      </span>

      {withPaws && (
        <ToastedPawSvg
          side="right"
          className="-ml-1.5 z-20 transition-transform duration-150 group-hover:-translate-x-0.5"
        />
      )}
    </button>
  );
}

/* ============================================================================
 * BUTTON 2: NaiwaSplitButton — Primary Action + Toasted-Paw Dropdown Trigger
 * ========================================================================== */
export function NaiwaSplitButton({
  skin: skinOverride,
  label,
  onPrimaryClick,
  menuItems,
  className,
}: {
  skin?: MoltSkin;
  label: React.ReactNode;
  onPrimaryClick?: () => void;
  menuItems: { id: string; label: string; badge?: string; onSelect?: () => void }[];
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  return (
    <div ref={ref} className={cn('relative inline-flex', open && 'z-40', className)}>
      <div
        className={cn(
          'inline-flex items-stretch overflow-hidden transition-all',
          skin === 'naiwa' &&
            'rounded-full bg-gradient-to-b from-[#FFE680] via-[#FFC928] to-[#FFA800] border border-[#F5BF2B] shadow-[0_4px_0_0_#E08900,inset_0_1.5px_1px_rgba(255,255,255,0.85)]',
          skin === 'y2k' &&
            'rounded-[2px] border-2 border-t-white border-l-white border-r-[#334155] border-b-[#0F172A] bg-gradient-to-b from-white via-[#CBD5E1] to-[#94A3B8] font-mono',
          skin === 'slop' && 'rounded-lg bg-indigo-600 text-white shadow-sm'
        )}
      >
        <button
          type="button"
          onClick={() => {
            playMoltSfx('duang', skin);
            onPrimaryClick?.();
          }}
          className={cn(
            'inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 text-xs font-black cursor-pointer transition-colors',
            skin === 'naiwa' && 'text-[#4A3208] hover:bg-white/20 active:bg-black/5',
            skin === 'y2k' && 'px-3.5 py-2 text-[#0F172A] uppercase hover:bg-white/40',
            skin === 'slop' && 'px-3.5 py-2 font-medium hover:bg-indigo-700'
          )}
        >
          {skin === 'naiwa' && <Naiwa3DToken size="sm" mood={open ? 'laugh' : 'deadpan'} />}
          <span>{label}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playMoltSfx('pop', skin);
            setOpen((o) => !o);
          }}
          className={cn(
            'px-3 flex items-center justify-center cursor-pointer transition-all border-l',
            skin === 'naiwa' &&
              'border-[#E59800]/40 bg-gradient-to-r from-[#75583B] to-[#523C26] text-[#FFF7E0] hover:brightness-110',
            skin === 'y2k' && 'border-slate-500 bg-[#0C132E] text-[#00F0FF]',
            skin === 'slop' && 'border-indigo-500 hover:bg-indigo-700'
          )}
          title="展开更多子动作"
        >
          <span
            className={cn('text-[10px] transition-transform duration-200', open && 'rotate-180')}
          >
            ▼
          </span>
        </button>
      </div>

      {open && (
        <div
          className={cn(
            'absolute left-0 top-full mt-2 w-56 z-50 p-1.5 origin-top-left animate-molt-pop',
            skin === 'naiwa' &&
              'rounded-[22px] bg-[#FFFDF8] border border-[#EED086] shadow-[0_18px_36px_-8px_rgba(195,135,15,0.3)]',
            skin === 'y2k' &&
              'rounded-[2px] bg-[#090E24] border-2 border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.4)] font-mono',
            skin === 'slop' && 'rounded-xl bg-white border border-slate-200 shadow-lg'
          )}
        >
          {menuItems.map((it) => (
            <button
              key={it.id}
              type="button"
              onClick={() => {
                playMoltSfx('pop', skin);
                it.onSelect?.();
                setOpen(false);
              }}
              className={cn(
                'w-full flex items-center justify-between px-3 py-2 text-xs text-left cursor-pointer transition-colors',
                skin === 'naiwa' && 'rounded-xl font-bold text-[#4A3510] hover:bg-[#FFF0B8]',
                skin === 'y2k' && 'text-[#E2F1FF] hover:bg-[#00F0FF] hover:text-black',
                skin === 'slop' && 'rounded-lg text-slate-700 hover:bg-slate-100'
              )}
            >
              <span>{it.label}</span>
              {it.badge && (
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#FFE484] text-[#4A3208]">
                  {it.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * BUTTON 3: NaiwaTogglePillButton — Deadpan-to-Belly-Laugh Stateful 3D Toggle
 * ========================================================================== */
export function NaiwaTogglePillButton({
  skin: skinOverride,
  active,
  onToggle,
  inactiveLabel = '点击唤醒奶娃加持',
  activeLabel = '哈哈哈哈奶娃加持中！',
  className,
}: {
  skin?: MoltSkin;
  active: boolean;
  onToggle: (next: boolean) => void;
  inactiveLabel?: string;
  activeLabel?: string;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

  return (
    <button
      type="button"
      onClick={() => {
        playMoltSfx(active ? 'pop' : 'laugh', skin);
        onToggle(!active);
      }}
      className={cn(
        'inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 text-xs font-black cursor-pointer select-none transition-all duration-200',
        skin === 'naiwa' &&
          (active
            ? 'rounded-full bg-gradient-to-b from-[#FFE680] via-[#FFC928] to-[#FFA800] text-[#4A3208] border border-[#F5BC22] shadow-[0_4px_0_0_#E08900,0_10px_20px_-4px_rgba(245,158,11,0.4)] -translate-y-0.5'
            : 'rounded-full bg-[#FFFDF8] text-[#6E5023] border border-[#EAD096] shadow-[0_3px_0_0_#DEC089] hover:bg-[#FFF7DC]'),
        skin === 'y2k' &&
          cn(
            'rounded-full font-mono border px-4 py-2',
            active
              ? 'bg-[#00F0FF] text-black border-white shadow-[0_0_16px_#00F0FF]'
              : 'bg-[#090F26] text-slate-300 border-[#283A75]'
          ),
        skin === 'slop' &&
          cn(
            'rounded-lg border px-4 py-2 font-medium',
            active
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white text-slate-700 border-slate-200'
          ),
        className
      )}
    >
      {skin === 'naiwa' && <Naiwa3DToken size="md" mood={active ? 'laugh' : 'deadpan'} />}
      <span>{active ? activeLabel : inactiveLabel}</span>
    </button>
  );
}

/* ============================================================================
 * BUTTON 4: NaiwaFloatingActionPill — Paw-Gripping Peeking FAB Capsule Button
 * ========================================================================== */
export function NaiwaFloatingActionPill({
  skin: skinOverride,
  label = '召唤奶娃 Agent',
  onClick,
  className,
}: {
  skin?: MoltSkin;
  label?: string;
  onClick?: () => void;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

  return (
    <div className={cn('relative inline-flex pt-5 group', className)}>
      {skin === 'naiwa' && (
        <img
          src="/assets/naiwa-peek.png"
          alt="Peeking FAB"
          className="pointer-events-none select-none absolute -top-0.5 left-4 w-11 h-9 object-contain z-20 drop-shadow-[0_2px_4px_rgba(140,95,10,0.25)] transition-transform duration-200 group-hover:-translate-y-0.5"
        />
      )}

      <button
        type="button"
        onClick={() => {
          playMoltSfx('duang', skin);
          onClick?.();
        }}
        className={cn(
          'relative z-10 inline-flex items-center gap-2 pl-14 pr-5 py-2.5 text-xs font-black cursor-pointer transition-all duration-150',
          skin === 'naiwa' &&
            'rounded-full bg-gradient-to-b from-[#FFFDF9] via-[#FFF6DC] to-[#FFE7A3] text-[#4A3208] border border-[#ECCB74] shadow-[0_5px_0_0_#DEC078,0_12px_24px_-6px_rgba(215,150,20,0.3)] hover:-translate-y-0.5 active:translate-y-1 active:shadow-none',
          skin === 'y2k' &&
            'pl-5 rounded-full bg-gradient-to-r from-[#00F0FF] to-[#FF2A85] text-black font-mono border border-white shadow-[0_0_16px_rgba(0,240,255,0.6)]',
          skin === 'slop' && 'pl-5 rounded-full bg-indigo-600 text-white font-medium shadow'
        )}
      >
        <Sparkles className="w-3.5 h-3.5 text-[#E08900]" />
        <span>{label}</span>
      </button>
    </div>
  );
}

/* ============================================================================
 * DROPDOWN 1: NaiwaSelect — Mouth-Opening 3D Anatomical Single-Select Dropdown!
 * ========================================================================== */
export interface NaiwaSelectItem {
  value: string;
  label: string;
  description?: string;
  tag?: string;
}

export function NaiwaSelect({
  skin: skinOverride,
  label,
  value,
  onChange,
  options,
  className,
}: {
  skin?: MoltSkin;
  label?: string;
  value: string;
  onChange: (val: string) => void;
  options: NaiwaSelectItem[];
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  return (
    <div ref={ref} className={cn('relative w-full', open && 'z-40', className)}>
      {label && (
        <label className="block text-xs font-bold mb-1.5 opacity-85">
          {skin === 'y2k' ? `> ${label}` : label}
        </label>
      )}

      <button
        type="button"
        onClick={() => {
          playMoltSfx('jaw', skin);
          setOpen((o) => !o);
        }}
        className={cn(
          'w-full flex items-center justify-between gap-2 text-left cursor-pointer select-none transition-all',
          skin === 'naiwa' &&
            cn(
              'p-1.5 pl-2 pr-2.5 rounded-full bg-gradient-to-b from-[#FFE88A] via-[#FFD24C] to-[#F5B014] border border-[#F5C138]',
              'shadow-[0_4px_0_0_#E08E00,0_10px_20px_-6px_rgba(230,150,10,0.32),inset_0_1.5px_1px_rgba(255,255,255,0.85)]',
              open && 'ring-4 ring-[#FFC629]/35'
            ),
          skin === 'y2k' &&
            'px-3.5 py-2.5 rounded-[2px] bg-[#050814] font-mono text-[#CCFF00] border-2 border-[#00F0FF]',
          skin === 'slop' &&
            'px-3.5 py-2.5 rounded-lg bg-white text-slate-800 border border-slate-200 shadow-sm'
        )}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {skin === 'naiwa' && <Naiwa3DToken size="sm" mood={open ? 'laugh' : 'deadpan'} />}
          <div
            className={cn(
              'flex items-center justify-between gap-2 min-w-0 flex-1 text-xs font-bold truncate',
              skin === 'naiwa' &&
                'px-3.5 py-1.5 rounded-full bg-[#FFFDF9] text-[#4A3510] shadow-inner'
            )}
          >
            <span className="truncate">{selected?.label}</span>
            {selected?.tag && (
              <span className="shrink-0 px-2 py-0.2 rounded-full text-[10px] bg-[#FFF0B8] text-[#6E4B0E]">
                {selected.tag}
              </span>
            )}
          </div>
        </div>

        {skin === 'naiwa' ? (
          <NaiwaMouthChevron open={open} />
        ) : (
          <span className={cn('text-xs transition-transform', open && 'rotate-180')}>▼</span>
        )}
      </button>

      {open && (
        <div
          className={cn(
            'absolute left-0 right-0 mt-2 z-50 p-2 space-y-1 max-h-64 overflow-y-auto origin-top animate-molt-pop',
            skin === 'naiwa' &&
              'rounded-[26px] bg-gradient-to-b from-[#FFFFFF] to-[#FFF8E4] border border-[#ECCB78] shadow-[0_22px_44px_-10px_rgba(190,130,15,0.34)]',
            skin === 'y2k' &&
              'rounded-[2px] bg-[#080E24] border-2 border-[#00F0FF] shadow-[0_0_24px_rgba(0,240,255,0.4)] font-mono',
            skin === 'slop' && 'rounded-xl bg-white border border-slate-200 shadow-xl'
          )}
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  playMoltSfx('pop', skin);
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={cn(
                  'w-full flex items-center justify-between gap-2 px-3 py-2 text-left cursor-pointer transition-all',
                  skin === 'naiwa' &&
                    cn(
                      'rounded-2xl',
                      active
                        ? 'bg-gradient-to-r from-[#FFE885] via-[#FFD54F] to-[#FFE885] text-[#4A3208] shadow-sm'
                        : 'text-[#5C4014] hover:bg-[#FFF3CC]/75'
                    ),
                  skin === 'y2k' &&
                    (active
                      ? 'bg-[#00F0FF] text-black font-bold'
                      : 'text-[#E2F1FF] hover:bg-[#14204B]'),
                  skin === 'slop' &&
                    cn(
                      'rounded-lg',
                      active ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
                    )
                )}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {skin === 'naiwa' && active && <ToastedPawSvg side="left" className="w-3.5 h-4" />}
                  <div className="min-w-0">
                    <div className="text-xs font-black truncate">{opt.label}</div>
                    {opt.description && (
                      <div className="text-[11px] opacity-75 truncate">{opt.description}</div>
                    )}
                  </div>
                </div>
                {skin === 'naiwa' && active ? (
                  <ToastedPawSvg side="right" className="w-3.5 h-4" />
                ) : (
                  active && <Check className="w-3.5 h-3.5 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * DROPDOWN 2: NaiwaMultiSelect — Searchable Multi-Capsule Combobox Dropdown!
 * ========================================================================== */
export function NaiwaMultiSelect({
  skin: skinOverride,
  label,
  options,
  values,
  onChange,
  placeholder = '点开奶娃大嘴挑选多个胶囊...',
  className,
}: {
  skin?: MoltSkin;
  label?: string;
  options: { value: string; label: string }[];
  values: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  const toggleVal = (val: string) => {
    playMoltSfx('pop', skin);
    if (values.includes(val)) onChange(values.filter((v) => v !== val));
    else onChange([...values, val]);
  };

  const filtered = options.filter((o) =>
    o.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div ref={ref} className={cn('relative w-full', open && 'z-40', className)}>
      {label && <label className="block text-xs font-bold mb-1.5 opacity-85">{label}</label>}

      <div
        onClick={() => {
          playMoltSfx('jaw', skin);
          setOpen((o) => !o);
        }}
        className={cn(
          'cursor-pointer transition-all',
          skin === 'naiwa' &&
            cn(
              'p-1.5 rounded-[26px] bg-gradient-to-b from-[#FFE682] via-[#FFC92B] to-[#ECA20B] border border-[#F5BF2E] shadow-[0_4px_0_0_#D18300,inset_0_1.5px_1px_rgba(255,255,255,0.88)]',
              open && 'ring-4 ring-[#FFC629]/35'
            ),
          skin === 'y2k' && 'min-h-[46px] flex items-center justify-between gap-2 px-3 py-1.5 rounded-[2px] bg-[#050814] border-2 border-[#00F0FF] font-mono',
          skin === 'slop' && 'min-h-[46px] flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200'
        )}
      >
        <div
          className={cn(
            'flex items-center justify-between gap-2 w-full',
            skin === 'naiwa' && 'min-h-[34px] px-2.5 py-1 rounded-[20px] bg-[#FFFDF9] shadow-inner'
          )}
        >
        <div className="flex flex-wrap items-center gap-1.5 flex-1">
          {skin === 'naiwa' && <Naiwa3DToken size="sm" mood={open ? 'laugh' : 'deadpan'} />}
          {values.length === 0 ? (
            <span className="text-xs opacity-55 px-1">{placeholder}</span>
          ) : (
            values.map((v) => {
              const item = options.find((o) => o.value === v);
              return (
                <span
                  key={v}
                  onClick={(e) => e.stopPropagation()}
                  className={cn(
                    'inline-flex items-center gap-1 pl-2.5 pr-1.5 py-0.5 text-xs font-bold',
                    skin === 'naiwa' &&
                      'rounded-full bg-gradient-to-b from-[#FFE680] to-[#FFB800] text-[#4A3208] shadow-sm',
                    skin === 'y2k' && 'rounded-[2px] bg-[#00F0FF] text-black',
                    skin === 'slop' && 'rounded-md bg-indigo-50 text-indigo-700'
                  )}
                >
                  <span>{item?.label ?? v}</span>
                  <button
                    type="button"
                    onClick={() => toggleVal(v)}
                    className="w-4 h-4 rounded-full inline-flex items-center justify-center bg-black/15 hover:bg-black/30 text-current cursor-pointer"
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                </span>
              );
            })
          )}
        </div>

        {skin === 'naiwa' ? <NaiwaMouthChevron open={open} /> : <span className="text-xs">▼</span>}
        </div>
      </div>

      {open && (
        <div
          className={cn(
            'absolute left-0 right-0 mt-2 z-50 p-2.5 space-y-2 origin-top animate-molt-pop',
            skin === 'naiwa' &&
              'rounded-[26px] bg-[#FFFDF9] border border-[#ECCB78] shadow-[0_22px_44px_-10px_rgba(190,130,15,0.34)]',
            skin === 'y2k' && 'rounded-[2px] bg-[#080E24] border-2 border-[#00F0FF] font-mono',
            skin === 'slop' && 'rounded-xl bg-white border border-slate-200 shadow-xl'
          )}
        >
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/5">
            <Search className="w-3.5 h-3.5 opacity-55" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索下拉胶囊选项..."
              className="w-full bg-transparent text-xs focus:outline-none"
            />
            {values.length > 0 && (
              <button
                type="button"
                onClick={() => onChange([])}
                className="text-[10px] font-bold opacity-65 hover:opacity-100 whitespace-nowrap cursor-pointer"
              >
                清空
              </button>
            )}
          </div>

          <div className="max-h-48 overflow-y-auto space-y-1">
            {filtered.length === 0 ? (
              <div className="py-4 text-center text-xs opacity-65 flex flex-col items-center gap-1.5">
                <Naiwa3DToken mood="deadpan" />
                <span>肚肚里没搜到这个选项</span>
              </div>
            ) : (
              filtered.map((opt) => {
                const checked = values.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => toggleVal(opt.value)}
                    className={cn(
                      'w-full flex items-center justify-between px-3 py-2 text-xs font-bold cursor-pointer transition-colors',
                      skin === 'naiwa' &&
                        cn(
                          'rounded-xl',
                          checked
                            ? 'bg-[#FFF0B8] text-[#4A3208]'
                            : 'text-[#5C4014] hover:bg-[#FFF8E2]'
                        ),
                      skin === 'y2k' &&
                        (checked
                          ? 'bg-[#00F0FF]/20 text-[#CCFF00]'
                          : 'text-slate-200 hover:bg-white/10'),
                      skin === 'slop' && 'rounded-lg hover:bg-slate-50'
                    )}
                  >
                    <span>{opt.label}</span>
                    <span
                      className={cn(
                        'w-4 h-4 rounded-md flex items-center justify-center border',
                        checked
                          ? 'bg-[#4FB383] border-[#3B9B6C] text-white'
                          : 'border-current/25'
                      )}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * DROPDOWN 3: NaiwaCascaderDropdown — Two-Column Cascading Selector Dropdown
 * ========================================================================== */
export interface NaiwaCascadeCategory {
  id: string;
  label: string;
  children: { id: string; label: string; tag?: string }[];
}

export function NaiwaCascaderDropdown({
  skin: skinOverride,
  label,
  categories,
  value,
  onChange,
  className,
}: {
  skin?: MoltSkin;
  label?: string;
  categories: NaiwaCascadeCategory[];
  value: [string, string];
  onChange: (next: [string, string]) => void;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [open, setOpen] = useState(false);
  const [activeCatId, setActiveCatId] = useState(value[0] || categories[0]?.id);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  const selectedCat = categories.find((c) => c.id === value[0]) ?? categories[0];
  const selectedChild =
    selectedCat?.children.find((ch) => ch.id === value[1]) ?? selectedCat?.children[0];
  const previewCat = categories.find((c) => c.id === activeCatId) ?? categories[0];

  return (
    <div ref={ref} className={cn('relative w-full', open && 'z-40', className)}>
      {label && <label className="block text-xs font-bold mb-1.5 opacity-85">{label}</label>}

      <button
        type="button"
        onClick={() => {
          playMoltSfx('jaw', skin);
          setOpen((o) => !o);
        }}
        className={cn(
          'w-full flex items-center justify-between gap-2 text-left cursor-pointer transition-all',
          skin === 'naiwa' &&
            cn(
              'p-1.5 pl-2 pr-2.5 rounded-full bg-gradient-to-b from-[#FFE88A] via-[#FFD24C] to-[#F5B014] border border-[#F5C138]',
              'shadow-[0_4px_0_0_#E08E00,inset_0_1.5px_1px_rgba(255,255,255,0.88)]',
              open && 'ring-4 ring-[#FFC629]/35'
            ),
          skin === 'y2k' &&
            'px-3.5 py-2.5 rounded-[2px] bg-[#050814] border-2 border-[#00F0FF] font-mono text-[#CCFF00]',
          skin === 'slop' && 'px-3.5 py-2.5 rounded-lg bg-white border border-slate-200'
        )}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {skin === 'naiwa' && <Naiwa3DToken size="sm" mood={open ? 'scholar' : 'deadpan'} />}
          <span
            className={cn(
              'text-xs font-bold truncate flex-1',
              skin === 'naiwa' && 'px-3 py-1.5 rounded-full bg-[#FFFDF9] text-[#4A3510] shadow-inner'
            )}
          >
            {selectedCat?.label} <span className="opacity-45 mx-1">/</span>{' '}
            <span className={cn(skin === 'naiwa' && 'text-[#D97706]')}>
              {selectedChild?.label}
            </span>
          </span>
        </div>
        {skin === 'naiwa' ? <NaiwaMouthChevron open={open} /> : <span className="text-xs">▼</span>}
      </button>

      {open && (
        <div
          className={cn(
            'absolute left-0 right-0 mt-2 z-50 grid grid-cols-2 overflow-hidden origin-top animate-molt-pop',
            skin === 'naiwa' &&
              'rounded-[26px] bg-[#FFFDF9] border border-[#ECCB78] shadow-[0_22px_44px_-10px_rgba(190,130,15,0.34)]',
            skin === 'y2k' && 'rounded-[2px] bg-[#080E24] border-2 border-[#00F0FF] font-mono',
            skin === 'slop' && 'rounded-xl bg-white border border-slate-200 shadow-xl'
          )}
        >
          <div className="p-2 border-r border-current/10 space-y-1">
            {categories.map((cat) => {
              const on = cat.id === previewCat?.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onMouseEnter={() => setActiveCatId(cat.id)}
                  onClick={() => setActiveCatId(cat.id)}
                  className={cn(
                    'w-full flex items-center justify-between px-3 py-2 text-xs font-bold cursor-pointer transition-colors',
                    skin === 'naiwa' &&
                      cn(
                        'rounded-xl',
                        on ? 'bg-[#FFE484] text-[#4A3208]' : 'text-[#5C4014] hover:bg-[#FFF6DA]'
                      ),
                    skin === 'y2k' && (on ? 'bg-[#00F0FF] text-black' : 'text-slate-300'),
                    skin === 'slop' &&
                      cn('rounded-lg', on ? 'bg-slate-100 text-slate-900' : 'text-slate-600')
                  )}
                >
                  <span>{cat.label}</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>
              );
            })}
          </div>

          <div className="p-2 space-y-1 bg-black/[0.015]">
            {previewCat?.children.map((ch) => {
              const chosen = value[0] === previewCat.id && value[1] === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    playMoltSfx('pop', skin);
                    onChange([previewCat.id, ch.id]);
                    setOpen(false);
                  }}
                  className={cn(
                    'w-full flex items-center justify-between px-3 py-2 text-xs font-bold cursor-pointer transition-colors',
                    skin === 'naiwa' &&
                      cn(
                        'rounded-xl',
                        chosen
                          ? 'bg-gradient-to-r from-[#E6F8EE] to-[#D2F2E0] text-[#1D5E3C]'
                          : 'text-[#5C4014] hover:bg-[#FFF3CC]'
                      ),
                    skin === 'y2k' &&
                      (chosen ? 'text-[#CCFF00]' : 'text-slate-200 hover:bg-white/10'),
                    skin === 'slop' &&
                      cn('rounded-lg', chosen ? 'text-indigo-600 bg-indigo-50' : 'hover:bg-slate-50')
                  )}
                >
                  <span>{ch.label}</span>
                  {chosen && <Check className="w-3.5 h-3.5" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * CAPSULE INPUT: NaiwaSearchCapsule — 3D Head Tilts & Tracks Your Typing!
 * ========================================================================== */
export function NaiwaSearchCapsule({
  skin: skinOverride,
  value,
  onChange,
  onSubmit,
  placeholder = '打字试试，左边 3D 奶娃会歪头跟着你的字看...',
  className,
}: {
  skin?: MoltSkin;
  value: string;
  onChange: (next: string) => void;
  onSubmit?: (val: string) => void;
  placeholder?: string;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [focused, setFocused] = useState(false);

  const lookX = focused ? Math.min(3, -2.2 + value.length * 0.22) : 0;
  const lookY = focused ? 1.2 : 0;
  const mood: MiniFaceMood = value.length > 18 ? 'laugh' : focused ? 'startled' : 'deadpan';

  return (
    <div
      className={cn(
        'flex items-center gap-2 transition-all',
        skin === 'naiwa' &&
          cn(
            'p-1.5 rounded-full bg-gradient-to-b from-[#FFE682] via-[#FFC92B] to-[#EEA20A] border border-[#F5BF2E]',
            'shadow-[0_4.5px_0_0_#D18300,0_10px_22px_-6px_rgba(215,145,15,0.32),inset_0_2px_2px_rgba(255,255,255,0.88)]',
            focused && 'ring-4 ring-[#FFC629]/35'
          ),
        skin === 'y2k' && 'p-1.5 rounded-full bg-[#050814] border-2 border-[#00F0FF] font-mono px-3',
        skin === 'slop' && 'p-1.5 rounded-full bg-white border border-slate-200 px-3 shadow-sm',
        className
      )}
    >
      {skin === 'naiwa' && <Naiwa3DToken size="md" mood={mood} lookX={lookX} lookY={lookY} />}

      <div
        className={cn(
          'flex-1 flex items-center min-w-0',
          skin === 'naiwa' && 'rounded-full bg-[#FFFDF9] px-3 py-0.5 shadow-inner'
        )}
      >
        <input
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onSubmit?.(value);
          }}
          placeholder={placeholder}
          className={cn(
            'flex-1 bg-transparent py-1 text-xs sm:text-sm focus:outline-none min-w-0',
            skin === 'naiwa' && 'text-[#4A3510] placeholder:text-[#B59A6D] font-bold',
            skin === 'y2k' && 'px-2 text-[#CCFF00] placeholder:text-slate-500',
            skin === 'slop' && 'px-2 text-slate-800 placeholder:text-slate-400'
          )}
        />

        {value && (
          <button
            type="button"
            onClick={() => {
              playMoltSfx('spit', skin);
              onChange('');
            }}
            className="p-1 rounded-full opacity-55 hover:opacity-100 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={() => {
          playMoltSfx('duang', skin);
          onSubmit?.(value);
        }}
        className={cn(
          'shrink-0 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-black cursor-pointer transition-all',
          skin === 'naiwa' &&
            'rounded-full bg-gradient-to-b from-[#FFE57F] via-[#FFC928] to-[#FFA800] text-[#4A3208] shadow-[0_2.5px_0_0_#E08900] active:translate-y-0.5',
          skin === 'y2k' && 'rounded-full bg-[#00F0FF] text-black',
          skin === 'slop' && 'rounded-full bg-indigo-600 text-white font-medium'
        )}
      >
        <Search className="w-3.5 h-3.5" />
        <span>搜一下</span>
      </button>
    </div>
  );
}
