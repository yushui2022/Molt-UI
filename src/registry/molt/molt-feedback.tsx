import React from 'react';
import { AlertCircle, CheckCircle2, Info, TriangleAlert } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';

/* ============================================================================
 * 1. MoltAlert — Semantic Callout Banner (3D Naiwa Mood Avatars in Naiwa mode!)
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
      <div
        className={cn(
          'flex items-start justify-between gap-3 p-4 rounded-xl border text-xs',
          c,
          className
        )}
      >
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

  const c = {
    info: 'from-[#FFF9E6] to-[#FFF2C6] border-[#ECCB72] text-[#5C4012]',
    success: 'from-[#ECFAF2] to-[#D8F3E4] border-[#9ADBB8] text-[#1D5E3C]',
    warning: 'from-[#FFF3D6] to-[#FFE4A3] border-[#F2BE54] text-[#6E4208]',
    danger: 'from-[#FFF0ED] to-[#FFE0DA] border-[#F5B1A6] text-[#7D2318]',
  }[tone];

  const naiwaSprite = {
    info: '/assets/naiwa-scholar.png',
    success: '/assets/naiwa-chaos.png',
    warning: '/assets/ui-awooga-eyes.png',
    danger: '/assets/ui-butt-close.png',
  }[tone];

  return (
    <div
      className={cn(
        'flex items-center justify-between gap-3 p-3.5 px-4 rounded-[24px] bg-gradient-to-b border-2 shadow-[0_6px_16px_-6px_rgba(180,130,30,0.18),inset_0_1.5px_0_#FFF] text-xs',
        c,
        className
      )}
    >
      <div className="flex items-center gap-3">
        <img
          src={naiwaSprite}
          alt=""
          className="w-9 h-9 object-contain shrink-0 drop-shadow-sm"
        />
        <div>
          <div className="font-black text-sm">{title}</div>
          {description && <div className="opacity-85 mt-0.5 leading-relaxed font-semibold">{description}</div>}
        </div>
      </div>
      {action}
    </div>
  );
}

/* ============================================================================
 * 2. MoltSkeleton — Warm Custard Shimmer / Cyber Matrix Scan Loader
 * ========================================================================== */
export function MoltSkeleton({
  skin: skinOverride,
  className,
}: {
  skin?: MoltSkin;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

  return (
    <div
      className={cn(
        'animate-pulse',
        skin === 'naiwa' &&
          'rounded-2xl bg-gradient-to-r from-[#F7E8C3] via-[#FFF4D6] to-[#F7E8C3] border border-[#EFE0B8]',
        skin === 'y2k' &&
          'rounded-[2px] bg-gradient-to-r from-[#0E1838] via-[#1B336B] to-[#0E1838] border border-[#00F0FF]/20',
        skin === 'slop' && 'rounded-lg bg-slate-200',
        className
      )}
    />
  );
}

/* ============================================================================
 * 3. MoltSpinner — Mini 3D Ouroboros Naiwa Ring / Dual Cyber Ring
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
      <div
        className={cn(
          'inline-flex items-center gap-2.5 font-mono text-xs text-[#00F0FF]',
          className
        )}
      >
        <span className="relative w-6 h-6 inline-flex items-center justify-center">
          <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#00F0FF] border-r-[#00F0FF] animate-spin" />
          <span className="w-3 h-3 rounded-full border-2 border-transparent border-b-[#FF2A85] border-l-[#CCFF00] animate-spin" />
        </span>
        {label && <span className="uppercase">{label}</span>}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2.5 text-xs font-black text-[#5C4014]',
        className
      )}
    >
      <img
        src="/assets/ui-ouroboros-spinner.png"
        alt="Loading"
        style={{ animationDuration: '1.6s' }}
        className="w-8 h-8 object-contain animate-spin drop-shadow-sm shrink-0"
      />
      {label && <span>{label}</span>}
    </div>
  );
}

/* ============================================================================
 * 4. MoltEmptyState — Mascot-Powered Empty / Zero-Data Placeholder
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

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center p-8',
        skin === 'naiwa' &&
          'rounded-[28px] bg-[#FFFDF8] border-2 border-dashed border-[#E8CA82]',
        skin === 'y2k' &&
          'rounded-[2px] bg-[#070B1C] border border-dashed border-[#00F0FF]/50',
        skin === 'slop' && 'rounded-xl bg-white border border-dashed border-slate-200',
        className
      )}
    >
      {skin === 'naiwa' && (
        <img
          src="/assets/naiwa-stare.png"
          alt="Empty Naiwa"
          className="w-24 h-24 object-contain mb-3 drop-shadow-[0_8px_14px_rgba(175,120,20,0.22)] animate-molt-float"
        />
      )}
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
          skin === 'naiwa' && 'text-[#4A3510]',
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
