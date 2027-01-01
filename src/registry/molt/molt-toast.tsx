import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { playMoltSfx } from './sfx';

export interface MoltToastProps {
  skin?: MoltSkin;
  title: string;
  description?: string;
  mood?: 'stare' | 'chaos';
  className?: string;
}

export function MoltToast({
  skin: skinOverride,
  title,
  description,
  mood = 'stare',
  className,
}: MoltToastProps) {
  const skin = useMoltSkin(skinOverride);
  const [nudging, setNudging] = useState(false);

  const triggerNudge = () => {
    playMoltSfx('duang', skin);
    setNudging(false);
    requestAnimationFrame(() => {
      setNudging(true);
      setTimeout(() => setNudging(false), 500);
    });
  };

  if (skin === 'slop') {
    return (
      <div
        className={cn(
          'flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm',
          className
        )}
      >
        <span className="mt-1 h-2.5 w-2.5 rounded-full bg-indigo-500 shrink-0" />
        <div>
          <p className="text-sm font-medium text-slate-900">{title}</p>
          {description && <p className="text-xs text-slate-500 mt-0.5">{description}</p>}
        </div>
      </div>
    );
  }

  if (skin === 'y2k') {
    return (
      <div
        className={cn(
          'rounded-[2px] bg-[#0B1024] border-2 border-t-white border-l-white border-r-[#334155] border-b-[#0F172A] shadow-[0_0_20px_rgba(255,42,133,0.35)] overflow-hidden',
          nudging && 'animate-molt-nudge',
          className
        )}
      >
        <div className="px-2.5 py-1 bg-gradient-to-r from-[#FF2A85] to-[#00F0FF] flex items-center justify-between text-[10px] font-mono font-bold text-white">
          <span>⚡ MSN_MESSENGER_ALERT.DLL</span>
          <button
            type="button"
            onClick={triggerNudge}
            className="px-1.5 py-0.5 bg-black/40 hover:bg-black/70 border border-white/60 rounded-[2px] text-[9px] cursor-pointer"
          >
            📳 闪屏震动 (NUDGE)
          </button>
        </div>
        <div className="p-3.5 flex items-center gap-3">
          <img src="/assets/y2k-orb.png" alt="Y2K Orb" className="w-11 h-11 object-contain shrink-0" />
          <div>
            <p className="text-xs font-mono font-bold text-[#00F0FF] uppercase">{title}</p>
            {description && <p className="text-xs font-mono text-slate-300 mt-1">{description}</p>}
          </div>
        </div>
      </div>
    );
  }

  // 100% 3D Body-Built Naiwa Toast: 3-slice stretched horizontal Naiwa body with upside-down kicking coal legs!
  const isChaos = mood === 'chaos' || nudging;
  return (
    <div
      onClick={triggerNudge}
      className={cn(
        'relative flex items-stretch w-full cursor-pointer select-none pt-3 drop-shadow-[0_10px_18px_rgba(115,76,18,0.26)]',
        nudging && 'animate-molt-nudge',
        className
      )}
      title="点击震动这只横躺的 3D 奶娃肉身通知条"
    >
      <img
        src={isChaos ? '/assets/ui-btn-overheat-left.png' : '/assets/ui-btn-head-left.png'}
        alt=""
        aria-hidden="true"
        className="w-20 h-auto object-fill shrink-0 block pointer-events-none z-10"
      />
      <div
        style={{
          backgroundImage: isChaos
            ? 'url(/assets/ui-btn-overheat-mid.png)'
            : 'url(/assets/ui-btn-belly-mid.png)',
          backgroundSize: '100% 100%',
        }}
        className="flex-1 min-w-0 -mx-[2px] py-4 px-2 flex flex-col justify-center"
      >
        <p className="text-xs sm:text-sm font-black text-[#3D290C] truncate">{title}</p>
        {description && (
          <p className="text-[11px] font-bold text-[#6E5023] truncate mt-0.5">{description}</p>
        )}
      </div>
      <img
        src={isChaos ? '/assets/ui-btn-overheat-right.png' : '/assets/ui-btn-butt-right.png'}
        alt=""
        aria-hidden="true"
        className="w-20 h-auto object-fill shrink-0 block pointer-events-none z-10"
      />
    </div>
  );
}
