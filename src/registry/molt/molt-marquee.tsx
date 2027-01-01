import React from 'react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';

export interface MoltMarqueeProps {
  skin?: MoltSkin;
  items: string[];
  className?: string;
}

export function MoltMarquee({
  skin: skinOverride,
  items,
  className,
}: MoltMarqueeProps) {
  const skin = useMoltSkin(skinOverride);
  const doubled = [...items, ...items, ...items, ...items];

  if (skin === 'slop') {
    return (
      <div className={cn('w-full py-2 px-4 bg-indigo-50/70 border-y border-indigo-100 text-center text-xs text-indigo-600 font-medium', className)}>
        ✨ Trusted by 10,000+ AI-powered enterprise workflows worldwide
      </div>
    );
  }

  if (skin === 'y2k') {
    return (
      <div
        className={cn(
          'w-full overflow-hidden py-2 bg-[#050816] border-y-2 border-[#00F0FF] shadow-[0_0_16px_rgba(0,240,255,0.35)] select-none',
          className
        )}
      >
        <div className="flex w-max animate-molt-marquee whitespace-nowrap">
          {doubled.map((item, idx) => (
            <span
              key={idx}
              style={{ fontFamily: "'Silkscreen', 'JetBrains Mono', monospace" }}
              className="mx-5 text-xs font-bold tracking-widest text-[#CCFF00] uppercase inline-flex items-center gap-3"
            >
              <span className="text-[#FF2A85]">★</span>
              {item}
              <span className="text-[#00F0FF]">//</span>
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'w-full overflow-hidden py-2.5 bg-gradient-to-r from-[#FFF2BF] via-[#FFE794] to-[#FFF2BF] border-y border-[#F0CE73] select-none',
        className
      )}
    >
      <div className="flex w-max animate-molt-marquee whitespace-nowrap">
        {doubled.map((item, idx) => (
          <span
            key={idx}
            style={{ fontFamily: "'Fredoka', 'PingFang SC', system-ui, sans-serif" }}
            className="mx-5 text-sm font-bold text-[#5C4012] inline-flex items-center gap-3"
          >
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-gradient-to-b from-[#7CD4A6] to-[#3E9E6F]" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
