import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { NaiwaBellyBoxFrame, NaiwaBodyButtonFrame } from './naiwa-frames';

export interface MoltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  skin?: MoltSkin;
  title?: string;
  subtitle?: string;
  peekingMascot?: 'stare' | 'chaos' | 'none';
  showFeet?: boolean;
  statusText?: string;
  headerRight?: React.ReactNode;
}

export function MoltCard({
  skin: skinOverride,
  title,
  subtitle,
  peekingMascot = 'stare',
  showFeet = true,
  statusText,
  headerRight,
  className,
  children,
  ...props
}: MoltCardProps) {
  const skin = useMoltSkin(skinOverride);
  const [shaded, setShaded] = useState(false);

  if (skin === 'slop') {
    return (
      <div
        className={cn(
          'rounded-xl bg-white border border-slate-200/90 shadow-sm p-6 text-slate-800',
          className
        )}
        {...props}
      >
        {(title || headerRight) && (
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              {title && <h3 className="text-base font-semibold text-slate-900">{title}</h3>}
              {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
            </div>
            {headerRight}
          </div>
        )}
        {children}
      </div>
    );
  }

  if (skin === 'y2k') {
    return (
      <div
        className={cn(
          'relative rounded-[2px] bg-[#0C1024] text-[#E2F1FF]',
          'border-t-2 border-l-2 border-r-2 border-b-2 border-t-[#E2E8F0] border-l-[#CBD5E1] border-r-[#334155] border-b-[#0F172A]',
          'shadow-[0_0_24px_rgba(0,240,255,0.18),0_10px_28px_rgba(0,0,0,0.65)]',
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between px-2.5 py-1.5 bg-gradient-to-r from-[#00F0FF] via-[#6E2CF2] to-[#FF2A85] border-b-2 border-[#1E293B] select-none">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-block w-3 h-3 rounded-[2px] bg-[#CCFF00] border border-black shadow-[0_0_6px_#CCFF00]" />
            <span
              style={{ fontFamily: "'Silkscreen', 'JetBrains Mono', monospace" }}
              className="text-xs font-bold tracking-wider text-white drop-shadow-[1px_1px_0_#000] truncate"
            >
              {title || 'MOLT_SYS_2000.EXE'}
            </span>
          </div>
          <div className="flex items-center gap-1">
            {headerRight}
            <button
              type="button"
              onClick={() => setShaded((s) => !s)}
              title="Window Shade (Collapse)"
              className="w-4 h-4 flex items-center justify-center text-[10px] font-bold text-black bg-gradient-to-b from-white to-slate-400 border border-t-white border-l-white border-r-slate-700 border-b-slate-800 active:translate-y-[0.5px]"
            >
              _
            </button>
            <span className="w-4 h-4 flex items-center justify-center text-[10px] font-bold text-black bg-gradient-to-b from-white to-slate-400 border border-t-white border-l-white border-r-slate-700 border-b-slate-800">
              □
            </span>
            <span className="w-4 h-4 flex items-center justify-center text-[10px] font-bold text-white bg-gradient-to-b from-[#FF6699] to-[#CC0044] border border-t-pink-200 border-l-pink-200 border-r-rose-950 border-b-rose-950">
              ×
            </span>
          </div>
        </div>

        {!shaded && (
          <div
            className="p-5 relative"
            style={{
              backgroundImage: 'radial-gradient(rgba(0, 240, 255, 0.10) 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }}
          >
            {subtitle && (
              <p className="text-xs font-mono text-[#00F0FF]/80 mb-3 uppercase tracking-wider">
                // {subtitle}
              </p>
            )}
            {children}
          </div>
        )}

        <div className="px-2.5 py-1 bg-[#141A33] border-t border-[#2A355C] flex items-center justify-between text-[10px] font-mono text-[#94A3B8]">
          <span>{statusText || 'STATUS: MILLENNIUM_KERNEL_OK'}</span>
          <span className="text-[#CCFF00]">● 128kbps STEREO</span>
        </div>
      </div>
    );
  }

  // 100% True 3D Swallowed-Torso Naiwa Body Card (Molded 3D Head & Shoulders + 3D Clay Rib Walls + Matte Belly Hide + 3D Coal Feet!)
  return (
    <div className={cn('w-full', className)} {...props}>
      <NaiwaBellyBoxFrame
        showHead={peekingMascot !== 'none'}
        showFeet={showFeet}
        bellyClassName="px-3 sm:px-4 py-2"
      >
        {(title || headerRight) && (
          <div className="flex items-start justify-between gap-3 mb-3.5">
            <div>
              {title && (
                <h3 className="text-base sm:text-lg font-black text-[#3D290C] flex items-center gap-2">
                  <img
                    src="/assets/ui-knob-head.png"
                    alt=""
                    aria-hidden="true"
                    className="w-5 h-5 object-contain shrink-0 drop-shadow-sm"
                  />
                  <span>{title}</span>
                </h3>
              )}
              {subtitle && <p className="text-xs font-bold text-[#7A5C32] mt-0.5">{subtitle}</p>}
            </div>
            {headerRight}
          </div>
        )}

        {children}

        {statusText && (
          <div className="mt-4 pt-3 border-t border-[#DFC99B] flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#7A5C32]">
            <span>{statusText}</span>
            <NaiwaBodyButtonFrame variant="secondary" size="xs">
              3D 吞屏肉身躯干
            </NaiwaBodyButtonFrame>
          </div>
        )}
      </NaiwaBellyBoxFrame>
    </div>
  );
}
