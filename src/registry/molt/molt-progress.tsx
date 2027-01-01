import React from 'react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { NaiwaBodyButtonFrame } from './naiwa-frames';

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

  // 100% 3D Body-Built Naiwa Progress: Headless 3D torso anchor -> growing 3D ui-chin-roll clay body -> crawling 3D Naiwa!
  return (
    <div className={cn('w-full pt-2 select-none', className)}>
      <div className="flex items-center justify-between text-xs font-black text-[#3D290C] mb-2">
        <span>{label || '3D 肉身拉长蓄力爬行中...'}</span>
        <NaiwaBodyButtonFrame variant="secondary" size="xs">
          {clamped}%
        </NaiwaBodyButtonFrame>
      </div>
      <div className="relative h-12 w-full flex items-center">
        {/* Track bed */}
        <div className="w-full h-3.5 rounded-full bg-[#E5D7BC] shadow-inner" />
        {/* Left 3D Headless Torso Anchor */}
        <img
          src="/assets/ui-centipede-seg.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 object-contain z-20 drop-shadow-sm"
        />
        {/* 3D Clay Roll Body Bar */}
        <div
          style={{
            width: `max(24px, ${clamped}%)`,
            backgroundImage: 'url(/assets/ui-chin-roll.png)',
            backgroundSize: '100% 100%',
          }}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-6 transition-all duration-300 z-10 drop-shadow-[0_4px_8px_rgba(125,80,12,0.25)]"
        />
        {/* Leading 3D Crawling Naiwa */}
        {showMascot && (
          <img
            src="/assets/naiwa-crawl.png"
            alt="Crawling Naiwa"
            style={{ left: `calc(${Math.min(92, Math.max(8, clamped))}% - 20px)` }}
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 w-14 h-10 object-contain drop-shadow-[0_5px_8px_rgba(115,76,18,0.3)] transition-all duration-300 z-30"
          />
        )}
      </div>
    </div>
  );
}
