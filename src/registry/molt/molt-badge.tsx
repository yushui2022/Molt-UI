import React from 'react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { NaiwaBodyButtonFrame } from './naiwa-frames';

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

  // 100% Pure 3D Miniature Naiwa Body Tadpole Badge (ZERO CSS pastel jelly pills!)
  const bodyVariant = {
    default: 'primary' as const,
    hot: 'danger' as const,
    mint: 'accent' as const,
  }[tone];

  return (
    <span className={cn('inline-flex items-center select-none', className)} {...props}>
      <NaiwaBodyButtonFrame variant={bodyVariant} size="xs">
        {children}
      </NaiwaBodyButtonFrame>
    </span>
  );
}
