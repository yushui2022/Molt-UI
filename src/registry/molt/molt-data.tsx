import React from 'react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { NaiwaBellyBoxFrame, NaiwaBodyButtonFrame } from './naiwa-frames';

/* ============================================================================
 * 1. MoltAvatar & MoltAvatarGroup — Framed inside Naiwa's 3D Donut O-Ring Body!
 * ========================================================================== */
export interface MoltAvatarProps {
  skin?: MoltSkin;
  src?: string;
  fallback?: string;
  size?: 'sm' | 'md' | 'lg';
  status?: 'online' | 'busy' | 'offline';
  className?: string;
}

export function MoltAvatar({
  skin: skinOverride,
  src,
  fallback = 'NW',
  size = 'md',
  status,
  className,
}: MoltAvatarProps) {
  const skin = useMoltSkin(skinOverride);
  const dim = { sm: 'w-9 h-9 text-[10px]', md: 'w-12 h-12 text-xs', lg: 'w-16 h-16 text-sm' }[size];

  if (skin === 'naiwa') {
    const innerSrc = src ?? '/assets/naiwa-stare.png';
    return (
      <div className={cn('relative inline-flex items-center justify-center shrink-0 select-none', dim, className)}>
        {/* Inner avatar inside the hollow center hole of Naiwa's O-Ring body */}
        <div className="w-[62%] h-[62%] rounded-full overflow-hidden bg-[#FAF2DF] flex items-center justify-center font-black text-[#3D290C]">
          {src || fallback === 'NW' ? (
            <img src={innerSrc} alt={fallback} className="w-full h-full object-contain" />
          ) : (
            <span>{fallback}</span>
          )}
        </div>
        {/* Outer 3D O-Ring Curved Naiwa Body Frame */}
        <img
          src="/assets/ui-donut-ring-body.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full object-contain drop-shadow-[0_4px_8px_rgba(115,76,18,0.28)]"
        />
        {status && (
          <span
            className={cn(
              'absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#FAF2DF] z-20',
              status === 'online' && 'bg-[#7A9E65]',
              status === 'busy' && 'bg-[#D95338]',
              status === 'offline' && 'bg-[#8C7A62]'
            )}
          />
        )}
      </div>
    );
  }

  const resolvedSrc = src ?? (skin === 'y2k' ? '/assets/y2k-orb.png' : undefined);

  return (
    <div className={cn('relative inline-flex shrink-0 select-none', dim, className)}>
      <div
        className={cn(
          'w-full h-full overflow-hidden flex items-center justify-center font-bold',
          skin === 'y2k' &&
            'rounded-[4px] bg-[#0B132E] text-[#00F0FF] font-mono border-2 border-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.45)]',
          skin === 'slop' && 'rounded-full bg-indigo-100 text-indigo-700 border border-white shadow-sm'
        )}
      >
        {resolvedSrc ? (
          <img src={resolvedSrc} alt={fallback} className="w-full h-full object-contain p-0.5" />
        ) : (
          <span>{fallback}</span>
        )}
      </div>
      {status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 w-3 h-3 rounded-full border-2',
            skin === 'y2k' ? 'border-[#060918]' : 'border-white',
            status === 'online' && (skin === 'y2k' ? 'bg-[#CCFF00] shadow-[0_0_6px_#CCFF00]' : 'bg-emerald-500'),
            status === 'busy' && 'bg-[#FF6B6B]',
            status === 'offline' && 'bg-slate-400'
          )}
        />
      )}
    </div>
  );
}

export function MoltAvatarGroup({
  skin: skinOverride,
  items,
  max = 4,
  className,
}: {
  skin?: MoltSkin;
  items: { src?: string; fallback: string }[];
  max?: number;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const shown = items.slice(0, max);
  const extra = items.length - shown.length;

  return (
    <div className={cn('inline-flex items-center -space-x-2', className)}>
      {shown.map((it, idx) => (
        <MoltAvatar key={idx} skin={skin} src={it.src} fallback={it.fallback} size="md" />
      ))}
      {extra > 0 &&
        (skin === 'naiwa' ? (
          <div className="relative w-12 h-12 flex items-center justify-center z-10">
            <img src="/assets/ui-knob-head.png" alt="" className="w-full h-full object-contain drop-shadow" />
            <span className="absolute px-1.5 py-0.2 rounded-full bg-[#FAF2DF]/90 text-[10px] font-black text-[#3D290C]">
              +{extra}
            </span>
          </div>
        ) : (
          <div
            className={cn(
              'w-11 h-11 flex items-center justify-center text-xs font-bold z-10',
              skin === 'y2k' && 'rounded-[4px] bg-[#FF2A85] text-white font-mono border-2 border-white',
              skin === 'slop' && 'rounded-full bg-slate-100 text-slate-600 border-2 border-white'
            )}
          >
            +{extra}
          </div>
        ))}
    </div>
  );
}

/* ============================================================================
 * 2. MoltStatCard — 100% 3D Swallowed-Torso KPI Card + 3D Body Delta Badge!
 * ========================================================================== */
export function MoltStatCard({
  skin: skinOverride,
  label,
  value,
  delta,
  trend = 'up',
  sparkline = [35, 52, 48, 70, 65, 88, 96],
  className,
}: {
  skin?: MoltSkin;
  label: string;
  value: string;
  delta?: string;
  trend?: 'up' | 'down';
  sparkline?: number[];
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

  if (skin === 'naiwa') {
    return (
      <NaiwaBellyBoxFrame showHead showFeet className={className} bellyClassName="p-2.5 sm:p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-black text-[#6E5023]">{label}</span>
          {delta && (
            <NaiwaBodyButtonFrame variant={trend === 'up' ? 'accent' : 'danger'} size="xs">
              {trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              <span>{delta}</span>
            </NaiwaBodyButtonFrame>
          )}
        </div>

        <div className="mt-2.5 flex items-end justify-between gap-3">
          <div className="text-2xl sm:text-3xl font-black tracking-tight text-[#3D290C]">{value}</div>
          <div className="flex items-end gap-1 h-9">
            {sparkline.map((v, i) => (
              <span
                key={i}
                style={{ height: `${Math.max(22, Math.min(100, v))}%` }}
                className={cn(
                  'w-2.5 rounded-t-md transition-all',
                  i === sparkline.length - 1
                    ? 'bg-[#4E3922] shadow-sm'
                    : 'bg-[#D9A22B]'
                )}
              />
            ))}
          </div>
        </div>
      </NaiwaBellyBoxFrame>
    );
  }

  return (
    <div
      className={cn(
        'p-5 transition-all',
        skin === 'y2k' &&
          'rounded-[2px] bg-[#0A0F24] text-[#E2F1FF] border-2 border-t-[#CBD5E1] border-l-[#CBD5E1] border-r-[#1E293B] border-b-[#0F172A] shadow-[0_0_20px_rgba(0,240,255,0.15)]',
        skin === 'slop' && 'rounded-xl bg-white text-slate-900 border border-slate-200 shadow-sm',
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={cn(
            'text-xs font-bold',
            skin === 'y2k' && 'font-mono uppercase text-[#00F0FF]',
            skin === 'slop' && 'text-slate-500 font-medium'
          )}
        >
          {label}
        </span>
        {delta && (
          <span
            className={cn(
              'inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold',
              skin === 'y2k' &&
                cn(
                  'rounded-[2px] font-mono',
                  trend === 'up' ? 'bg-[#CCFF00]/15 text-[#CCFF00]' : 'bg-[#FF2A85]/20 text-[#FF2A85]'
                ),
              skin === 'slop' &&
                cn(
                  'rounded-full font-medium',
                  trend === 'up' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                )
            )}
          >
            {trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {delta}
          </span>
        )}
      </div>

      <div className="mt-3 flex items-end justify-between gap-4">
        <div
          style={{ fontFamily: skin === 'y2k' ? "'Orbitron', monospace" : undefined }}
          className={cn('text-2xl sm:text-3xl font-black tracking-tight', skin === 'y2k' && 'text-white')}
        >
          {value}
        </div>
        <div className="flex items-end gap-1 h-9">
          {sparkline.map((v, i) => (
            <span
              key={i}
              style={{ height: `${Math.max(18, Math.min(100, v))}%` }}
              className={cn(
                'w-2 transition-all',
                skin === 'y2k' &&
                  (i === sparkline.length - 1 ? 'bg-[#CCFF00] shadow-[0_0_8px_#CCFF00]' : 'bg-[#00F0FF]/55'),
                skin === 'slop' && cn('rounded-sm', i === sparkline.length - 1 ? 'bg-indigo-600' : 'bg-indigo-200')
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. MoltTable — 100% 3D Swallowed-Torso Data Table
 * ========================================================================== */
export interface MoltTableColumn<T> {
  key: keyof T | string;
  header: string;
  render?: (row: T) => React.ReactNode;
}

export function MoltTable<T extends Record<string, unknown>>({
  skin: skinOverride,
  columns,
  rows,
  className,
}: {
  skin?: MoltSkin;
  columns: MoltTableColumn<T>[];
  rows: T[];
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

  const tableEl = (
    <table className="w-full text-left border-collapse text-xs">
      <thead>
        <tr
          className={cn(
            skin === 'naiwa' && 'bg-[#EADAC0] text-[#3D290C] border-b-2 border-[#D4BE90]',
            skin === 'y2k' && 'bg-[#101A3B] text-[#00F0FF] font-mono uppercase border-b border-[#25366E]',
            skin === 'slop' && 'bg-slate-50 text-slate-600 border-b border-slate-200'
          )}
        >
          {columns.map((col, idx) => (
            <th key={idx} className="px-3.5 py-2.5 font-black whitespace-nowrap">
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rIdx) => (
          <tr
            key={rIdx}
            className={cn(
              'transition-colors',
              skin === 'naiwa' &&
                'border-b last:border-b-0 border-[#E5D4B3] text-[#3D290C] font-bold hover:bg-[#EFE2C8]',
              skin === 'y2k' &&
                'border-b last:border-b-0 border-[#17234D] font-mono text-slate-200 hover:bg-[#0E1838]',
              skin === 'slop' &&
                'border-b last:border-b-0 border-slate-100 text-slate-700 hover:bg-slate-50/80'
            )}
          >
            {columns.map((col, cIdx) => (
              <td key={cIdx} className="px-3.5 py-2.5">
                {col.render ? col.render(row) : String(row[col.key as keyof T] ?? '')}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );

  if (skin === 'naiwa') {
    return (
      <NaiwaBellyBoxFrame
        showHead
        showFeet
        className={className}
        bellyClassName="overflow-x-auto overflow-y-hidden rounded-xl"
      >
        {tableEl}
      </NaiwaBellyBoxFrame>
    );
  }

  return (
    <div
      className={cn(
        'w-full overflow-x-auto',
        skin === 'y2k' && 'rounded-[2px] bg-[#070B1D] border-2 border-[#25366E]',
        skin === 'slop' && 'rounded-xl bg-white border border-slate-200 shadow-sm',
        className
      )}
    >
      {tableEl}
    </div>
  );
}
