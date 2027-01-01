import React from 'react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { playMoltSfx } from './sfx';

export interface MoltSwitchProps {
  skin?: MoltSkin;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
  className?: string;
}

export function MoltSwitch({
  skin: skinOverride,
  checked,
  onCheckedChange,
  label,
  className,
}: MoltSwitchProps) {
  const skin = useMoltSkin(skinOverride);

  if (skin === 'slop') {
    return (
      <label className={cn('inline-flex items-center gap-2.5 cursor-pointer select-none', className)}>
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          onClick={() => onCheckedChange(!checked)}
          className={cn(
            'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
            checked ? 'bg-indigo-600' : 'bg-slate-200'
          )}
        >
          <span
            className={cn(
              'inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm',
              checked ? 'translate-x-6' : 'translate-x-1'
            )}
          />
        </button>
        {label && <span className="text-sm text-slate-700">{label}</span>}
      </label>
    );
  }

  if (skin === 'y2k') {
    return (
      <label className={cn('inline-flex items-center gap-3 cursor-pointer select-none', className)}>
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          onClick={() => onCheckedChange(!checked)}
          className={cn(
            'relative inline-flex h-8 w-20 items-center px-1 rounded-[2px] transition-all',
            'border-t-2 border-l-2 border-r-2 border-b-2 border-t-[#1E293B] border-l-[#1E293B] border-r-[#E2E8F0] border-b-[#CBD5E1]',
            checked
              ? 'bg-[#071526] shadow-[inset_0_0_12px_rgba(0,240,255,0.55),0_0_12px_rgba(0,240,255,0.35)]'
              : 'bg-[#0B0E1D]'
          )}
        >
          <span className="absolute left-2 text-[9px] font-mono font-bold text-[#00F0FF]">ON</span>
          <span className="absolute right-1.5 text-[9px] font-mono font-bold text-slate-500">
            OFF
          </span>
          <span
            className={cn(
              'relative z-10 inline-flex h-5 w-8 items-center justify-center rounded-[2px] transition-transform duration-150',
              'bg-gradient-to-b from-white via-slate-200 to-slate-400',
              'border border-t-white border-l-white border-r-slate-700 border-b-slate-800',
              checked ? 'translate-x-9' : 'translate-x-0'
            )}
          >
            <span
              className={cn(
                'w-2 h-2 rounded-full',
                checked ? 'bg-[#CCFF00] shadow-[0_0_6px_#CCFF00]' : 'bg-rose-500'
              )}
            />
          </span>
        </button>
        {label && (
          <span className="text-xs font-mono font-bold tracking-wider uppercase text-[#E2F1FF]">
            {label}
          </span>
        )}
      </label>
    );
  }

  // Authentic 3D Soft-Clay Naiwa Switch:
  // Outer span handles translate-x-10 (never collided with keyframe animations!),
  // inner span renders real 3D Naiwa round head (OFF) <-> 3D belly-laugh head (ON)!
  return (
    <label className={cn('inline-flex items-center gap-3 cursor-pointer select-none', className)}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => {
          playMoltSfx(checked ? 'pop' : 'laugh', skin);
          onCheckedChange(!checked);
        }}
        className={cn(
          'relative inline-flex h-10 w-20 items-center rounded-full p-1 transition-colors duration-200 border-2 shrink-0',
          checked
            ? 'bg-gradient-to-r from-[#68C899] to-[#46A778] border-[#3E9A6C] shadow-[inset_0_2px_5px_rgba(25,90,55,0.28),0_4px_12px_rgba(70,167,120,0.28)]'
            : 'bg-[#F8ECCE] border-[#E5C67E] shadow-[inset_0_2px_5px_rgba(165,120,40,0.18)]'
        )}
      >
        <span className="sr-only">{label || '切换灵魂震颤状态'}</span>
        <span
          className={cn(
            'relative inline-flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-200 ease-out',
            checked ? 'translate-x-9' : 'translate-x-0'
          )}
        >
          <span
            className={cn(
              'relative w-8 h-8 rounded-full overflow-hidden flex items-center justify-center',
              'bg-gradient-to-b from-[#FFF1B8] via-[#FFCA2C] to-[#F5A300]',
              'border border-white/85 shadow-[0_3px_8px_rgba(140,85,0,0.34),inset_0_1.5px_2px_rgba(255,255,255,0.9)]',
              checked && 'animate-molt-wiggle'
            )}
          >
            <img
              src="/assets/ui-knob-head.png"
              alt=""
              className={cn(
                'pointer-events-none absolute inset-0 w-full h-full object-contain scale-110 transition-opacity duration-150',
                checked ? 'opacity-0' : 'opacity-100'
              )}
            />
            <img
              src="/assets/naiwa-chaos.png"
              alt=""
              className={cn(
                'pointer-events-none absolute inset-0 w-full h-full object-contain scale-[1.4] translate-y-[18%] transition-opacity duration-150',
                checked ? 'opacity-100' : 'opacity-0'
              )}
            />
          </span>
        </span>
      </button>
      {label && (
        <span
          style={{ fontFamily: "'Fredoka', 'PingFang SC', system-ui, sans-serif" }}
          className="text-sm font-bold text-[#4A3510]"
        >
          {label}{' '}
          <span className="text-xs font-medium text-[#8C6D3F]">
            ({checked ? '瞳孔地震中' : '捧肚呆立'})
          </span>
        </span>
      )}
    </label>
  );
}
