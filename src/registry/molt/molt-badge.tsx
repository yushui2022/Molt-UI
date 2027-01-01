import React from 'react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';

export interface MoltBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  skin?: MoltSkin;
  tone?: 'default' | 'hot' | 'mint';
}

export function MoltBadge({
  skin: skinOverride,
  tone = 'default',
  className,
  children,
  ...props
}: MoltBadgeProps) {
  const skin = useMoltSkin(skinOverride);

  if (skin === 'slop') {
    const slopTone = {
      default: 'bg-indigo-50 text-indigo-600 border-indigo-100',
      hot: 'bg-purple-50 text-purple-600 border-purple-100',
      mint: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    }[tone];
    return (
      <span
        className={cn(
          'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
          slopTone,
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }

  if (skin === 'y2k') {
    const y2kTone = {
      default:
        'bg-gradient-to-r from-[#00F0FF] via-[#E2E8F0] to-[#FF2A85] text-[#050816] border-white',
      hot: 'bg-gradient-to-r from-[#FF2A85] via-[#FF9CEE] to-[#7000FF] text-white border-pink-200',
      mint: 'bg-gradient-to-r from-[#CCFF00] via-[#00F0FF] to-[#00FFA3] text-[#050816] border-lime-100',
    }[tone];

    return (
      <span
        style={{
          fontFamily: "'Silkscreen', 'JetBrains Mono', monospace",
          backgroundSize: '200% 200%',
        }}
        className={cn(
          'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[2px] text-[10px] font-bold uppercase tracking-wider border animate-molt-holo shadow-[0_0_10px_rgba(0,240,255,0.4)]',
          y2kTone,
          className
        )}
        {...props}
      >
        ✦ {children}
      </span>
    );
  }

  // Authentic Naiwa Soft Creamy Capsule Pill Badge
  const naiwaTone = {
    default: 'bg-gradient-to-b from-[#FFF3C4] to-[#FFE48F] text-[#69460A] border-[#F2CE68]',
    hot: 'bg-gradient-to-b from-[#FFE8E2] to-[#FFD2C7] text-[#8C2D19] border-[#F5B4A6]',
    mint: 'bg-gradient-to-b from-[#E5F7ED] to-[#CBEEDB] text-[#1F6642] border-[#9FDAB9]',
  }[tone];

  return (
    <span
      style={{ fontFamily: "'Fredoka', 'PingFang SC', system-ui, sans-serif" }}
      className={cn(
        'inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border shadow-[0_2px_6px_rgba(180,130,30,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] select-none',
        naiwaTone,
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
