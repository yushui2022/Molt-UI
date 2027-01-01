import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { NaiwaBellyBoxFrame } from './naiwa-frames';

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
              backgroundImage:
                'radial-gradient(rgba(0, 240, 255, 0.10) 1px, transparent 1px)',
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

  // Authentic 3D Naiwa Belly Box Frame Card (3D Head + Overhanging Toasted Paws on top, Thick Golden Clay Body Wall, Cream Belly Interior, 3D Feet below!)
  return (
    <div className={cn('w-full', className)} {...props}>
      <NaiwaBellyBoxFrame
        showHead={peekingMascot !== 'none'}
        showFeet={showFeet}
        headSize="md"
        headAlign="right"
        bellyClassName="p-5 sm:p-6"
      >
        {(title || headerRight) && (
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              {title && (
                <h3
                  style={{ fontFamily: "'Fredoka', 'PingFang SC', system-ui, sans-serif" }}
                  className="text-base sm:text-lg font-black text-[#4A3510] flex items-center gap-2"
                >
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-gradient-to-b from-[#7CD4A6] to-[#3B9B6C] shadow-[0_0_0_3px_rgba(91,185,140,0.2)]" />
                  {title}
                </h3>
              )}
              {subtitle && <p className="text-xs font-bold text-[#8C6D3F] mt-0.5">{subtitle}</p>}
            </div>
            {headerRight}
          </div>
        )}

        {children}

        {statusText && (
          <div className="mt-4 pt-3 border-t border-[#F2E2BE] flex items-center justify-between text-xs font-bold text-[#8C6D3F]">
            <span>{statusText}</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#FFF2C2] text-[#6E4B0E] border border-[#F5D782] text-[11px]">
              duang~duang 3D 肚肚框
            </span>
          </div>
        )}
      </NaiwaBellyBoxFrame>
    </div>
  );
}
