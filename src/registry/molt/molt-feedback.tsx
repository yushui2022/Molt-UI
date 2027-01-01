import React from 'react';
import { AlertCircle, CheckCircle2, Info, TriangleAlert } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { NaiwaBellyBoxFrame, type NaiwaBodyButtonVariant } from './naiwa-frames';

/* ============================================================================
 * 1. MoltAlert — 100% 3-Slice 3D Stretched Naiwa Body Banner (ZERO pastel CSS rectangles!)
 * ========================================================================== */
export function MoltAlert({
  skin: skinOverride,
  tone = 'info',
  title,
  description,
  action,
  className,
}: {
  skin?: MoltSkin;
  tone?: 'info' | 'success' | 'warning' | 'danger';
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const Icon = {
    info: Info,
    success: CheckCircle2,
    warning: TriangleAlert,
    danger: AlertCircle,
  }[tone];

  if (skin === 'slop') {
    const c = {
      info: 'bg-indigo-50/70 border-indigo-200 text-indigo-900',
      success: 'bg-emerald-50/70 border-emerald-200 text-emerald-900',
      warning: 'bg-amber-50/70 border-amber-200 text-amber-900',
      danger: 'bg-red-50/70 border-red-200 text-red-900',
    }[tone];
    return (
      <div className={cn('flex items-start justify-between gap-3 p-4 rounded-xl border text-xs', c, className)}>
        <div className="flex items-start gap-2.5">
          <Icon className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold">{title}</div>
            {description && <div className="opacity-80 mt-0.5">{description}</div>}
          </div>
        </div>
        {action}
      </div>
    );
  }

  if (skin === 'y2k') {
    const c = {
      info: 'border-[#00F0FF] text-[#00F0FF]',
      success: 'border-[#CCFF00] text-[#CCFF00]',
      warning: 'border-[#FFB800] text-[#FFB800]',
      danger: 'border-[#FF2A85] text-[#FF2A85]',
    }[tone];
    return (
      <div
        className={cn(
          'flex items-start justify-between gap-3 p-3.5 rounded-[2px] bg-[#070C1F] border-l-4 border font-mono text-xs',
          c,
          className
        )}
      >
        <div className="flex items-start gap-2.5">
          <Icon className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold uppercase">{title}</div>
            {description && <div className="text-slate-300 mt-1">{description}</div>}
          </div>
        </div>
        {action}
      </div>
    );
  }

  // 100% 3-Slice 3D Stretched Naiwa Body Banner!
  const sliceMap: Record<
    typeof tone,
    { l: string; m: string; r: string; mirrorR?: boolean; variant: NaiwaBodyButtonVariant }
  > = {
    info: {
      l: '/assets/ui-btn-head-left.png',
      m: '/assets/ui-btn-belly-mid.png',
      r: '/assets/ui-btn-butt-right.png',
      variant: 'primary',
    },
    success: {
      l: '/assets/ui-btn-sage-left.png',
      m: '/assets/ui-btn-sage-mid.png',
      r: '/assets/ui-btn-sage-right.png',
      variant: 'accent',
    },
    warning: {
      l: '/assets/ui-paw-cap-left.png',
      m: '/assets/ui-paw-belly-mid.png',
      r: '/assets/ui-paw-cap-left.png',
      mirrorR: true,
      variant: 'secondary',
    },
    danger: {
      l: '/assets/ui-btn-overheat-left.png',
      m: '/assets/ui-btn-overheat-mid.png',
      r: '/assets/ui-btn-overheat-right.png',
      variant: 'danger',
    },
  };
  const s = sliceMap[tone];

  return (
    <div
      className={cn(
        'relative flex items-stretch w-full select-none drop-shadow-[0_8px_16px_rgba(115,76,18,0.22)]',
        className
      )}
    >
      <img
        src={s.l}
        alt=""
        aria-hidden="true"
        className="w-16 sm:w-20 h-auto object-fill shrink-0 block pointer-events-none z-10"
      />
      <div
        style={{
          backgroundImage: `url(${s.m})`,
          backgroundSize: '100% 100%',
        }}
        className="flex-1 min-w-0 -mx-[2px] py-4 px-2 flex items-center justify-between gap-3 text-xs"
      >
        <div className="min-w-0">
          <div className="font-black text-xs sm:text-sm text-[#3D290C] truncate">{title}</div>
          {description && (
            <div className="text-[11px] font-bold text-[#6E5023] truncate mt-0.5">{description}</div>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      <img
        src={s.r}
        alt=""
        aria-hidden="true"
        className={cn(
          'w-16 sm:w-20 h-auto object-fill shrink-0 block pointer-events-none z-10',
          s.mirrorR && 'scale-x-[-1]'
        )}
      />
    </div>
  );
}

/* ============================================================================
 * 2. MoltSkeleton — Pulsing 3D Clay Roll Sausage Bone (`ui-chin-roll.png`)!
 * ========================================================================== */
export function MoltSkeleton({
  skin: skinOverride,
  className,
}: {
  skin?: MoltSkin;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

  if (skin === 'naiwa') {
    return (
      <div
        style={{
          backgroundImage: 'url(/assets/ui-chin-roll.png)',
          backgroundSize: '100% 100%',
        }}
        className={cn('animate-pulse opacity-75 drop-shadow-sm', className)}
      />
    );
  }

  return (
    <div
      className={cn(
        'animate-pulse',
        skin === 'y2k' &&
          'rounded-[2px] bg-gradient-to-r from-[#0E1838] via-[#1B336B] to-[#0E1838] border border-[#00F0FF]/20',
        skin === 'slop' && 'rounded-lg bg-slate-200',
        className
      )}
    />
  );
}

/* ============================================================================
 * 3. MoltSpinner — 3D Ouroboros Self-Butt-Biting Naiwa Ring
 * ========================================================================== */
export function MoltSpinner({
  skin: skinOverride,
  label,
  className,
}: {
  skin?: MoltSkin;
  label?: string;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

  if (skin === 'slop') {
    return (
      <div className={cn('inline-flex items-center gap-2 text-xs text-slate-500', className)}>
        <span className="w-4 h-4 rounded-full border-2 border-slate-200 border-t-indigo-600 animate-spin" />
        {label && <span>{label}</span>}
      </div>
    );
  }

  if (skin === 'y2k') {
    return (
      <div className={cn('inline-flex items-center gap-2.5 font-mono text-xs text-[#00F0FF]', className)}>
        <span className="relative w-6 h-6 inline-flex items-center justify-center">
          <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#00F0FF] border-r-[#00F0FF] animate-spin" />
          <span className="w-3 h-3 rounded-full border-2 border-transparent border-b-[#FF2A85] border-l-[#CCFF00] animate-spin" />
        </span>
        {label && <span className="uppercase">{label}</span>}
      </div>
    );
  }

  return (
    <div className={cn('inline-flex items-center gap-2.5 text-xs font-black text-[#3D290C]', className)}>
      <img
        src="/assets/ui-ouroboros-spinner.png"
        alt="Loading"
        style={{ animationDuration: '1.6s' }}
        className="w-9 h-9 object-contain animate-spin drop-shadow-sm shrink-0"
      />
      {label && <span>{label}</span>}
    </div>
  );
}

/* ============================================================================
 * 4. MoltEmptyState — 3D Swallowed-Torso + Hollow Ear-to-Ear Empty Head Tunnel!
 * ========================================================================== */
export function MoltEmptyState({
  skin: skinOverride,
  title,
  description,
  action,
  className,
}: {
  skin?: MoltSkin;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

  if (skin === 'naiwa') {
    return (
      <NaiwaBellyBoxFrame
        showHead
        showFeet
        className={className}
        bellyClassName="flex flex-col items-center justify-center text-center py-4 px-3"
      >
        <img
          src="/assets/ui-head-tunnel.png"
          alt="Empty Head Tunnel"
          className="w-24 h-24 object-contain mb-2 drop-shadow-[0_8px_14px_rgba(120,78,16,0.25)] animate-molt-float"
        />
        <h4 className="text-sm font-black text-[#3D290C]">{title}</h4>
        {description && (
          <p className="text-xs font-bold text-[#7A5C32] max-w-xs mt-1 mb-3">{description}</p>
        )}
        {action}
      </NaiwaBellyBoxFrame>
    );
  }

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center p-8',
        skin === 'y2k' && 'rounded-[2px] bg-[#070B1C] border border-dashed border-[#00F0FF]/50',
        skin === 'slop' && 'rounded-xl bg-white border border-dashed border-slate-200',
        className
      )}
    >
      {skin === 'y2k' && (
        <img
          src="/assets/y2k-star.png"
          alt="Empty Y2K"
          className="w-20 h-20 object-contain mb-3 drop-shadow-[0_0_12px_rgba(0,240,255,0.5)]"
        />
      )}
      <h4
        className={cn(
          'text-sm font-black',
          skin === 'y2k' && 'font-mono uppercase text-[#00F0FF]',
          skin === 'slop' && 'text-slate-900 font-semibold'
        )}
      >
        {title}
      </h4>
      {description && <p className="text-xs opacity-70 max-w-xs mt-1 mb-4">{description}</p>}
      {action}
    </div>
  );
}
