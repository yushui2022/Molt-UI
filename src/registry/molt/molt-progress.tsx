import React from 'react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';

export interface MoltProgressProps {
  skin?: MoltSkin;
  value: number; // 0 to 100
  label?: string;
  showMascot?: boolean;
  className?: string;
}

export function MoltProgress({
  skin: skinOverride,
  value,
  label,
  showMascot = true,
  className,
}: MoltProgressProps) {
  const skin = useMoltSkin(skinOverride);
  const clamped = Math.max(0, Math.min(100, value));

  if (skin === 'slop') {
    return (
      <div className={cn('w-full', className)}>
        {label && (
          <div className="flex justify-between text-xs text-slate-600 mb-1.5">
            <span>{label}</span>
            <span>{clamped}%</span>
          </div>
        )}
        <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            style={{ width: `${clamped}%` }}
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-300"
          />
        </div>
      </div>
    );
  }

  if (skin === 'y2k') {
    const totalBlocks = 20;
    const activeBlocks = Math.round((clamped / 100) * totalBlocks);

    return (
      <div className={cn('w-full', className)}>
        <div className="flex items-center justify-between text-xs font-mono mb-1.5">
          <span className="text-[#00F0FF] uppercase tracking-wider">
            {label || 'WINAMP_BUFFER_STREAM'}
          </span>
          <span className="text-[#CCFF00] font-bold">[{String(clamped).padStart(3, '0')}%]</span>
        </div>
        <div className="p-1.5 bg-[#060814] border-2 border-t-[#0F172A] border-l-[#0F172A] border-r-[#64748B] border-b-[#94A3B8] flex gap-1">
          {Array.from({ length: totalBlocks }).map((_, i) => {
            const lit = i < activeBlocks;
            const blockColor =
              i > 15
                ? 'bg-[#FF2A85] shadow-[0_0_8px_#FF2A85]'
                : i > 10
                ? 'bg-[#CCFF00] shadow-[0_0_8px_#CCFF00]'
                : 'bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]';
            return (
              <div
                key={i}
                className={cn(
                  'h-4 flex-1 rounded-[1px] transition-all duration-150',
                  lit ? blockColor : 'bg-[#151C36]'
                )}
              />
            );
          })}
        </div>
      </div>
    );
  }

  // Authentic Naiwa Soft Pudding Progress Track (NO harsh black outline)
  return (
    <div className={cn('w-full pt-4', className)}>
      <div className="flex items-center justify-between text-xs font-bold text-[#4A3510] mb-2">
        <span style={{ fontFamily: "'Fredoka', 'PingFang SC', system-ui, sans-serif" }}>
          {label || '奶肚蓄力爬行中...'}
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-[#FFF0B8] text-[#6E4B0E] border border-[#F3D27A]">
          {clamped}%
        </span>
      </div>
      <div className="relative h-5 w-full rounded-full bg-[#F9EED2] border border-[#EAD29E] shadow-[inset_0_2px_4px_rgba(170,120,30,0.14)] overflow-visible">
        <div
          style={{ width: `${clamped}%` }}
          className="relative h-full rounded-full bg-gradient-to-r from-[#FFE066] via-[#FFC629] to-[#FFA000] shadow-[0_2px_10px_rgba(255,179,0,0.38)] transition-all duration-300"
        >
          <span className="pointer-events-none absolute inset-x-2 top-[2px] h-[4px] rounded-full bg-white/60" />
        </div>
        {showMascot && (
          <img
            src="/assets/naiwa-crawl.png?v=2"
            alt="Crawling Naiwa"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            style={{ left: `calc(${Math.min(92, Math.max(4, clamped))}% - 22px)` }}
            className="pointer-events-none select-none absolute -top-7 w-12 h-12 object-contain drop-shadow-[0_4px_6px_rgba(140,95,20,0.28)] transition-all duration-300 z-20"
          />
        )}
      </div>
    </div>
  );
}
