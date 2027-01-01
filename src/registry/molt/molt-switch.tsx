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
            'relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer',
            checked ? 'bg-indigo-600' : 'bg-slate-200'
          )}
        >
          <span
            className={cn(
              'inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform',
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
          onClick={() => {
            playMoltSfx('pop', skin);
            onCheckedChange(!checked);
          }}
          className={cn(
            'relative inline-flex h-7 w-14 items-center rounded-[2px] p-0.5 transition-all cursor-pointer',
            'border-2 border-t-[#1E293B] border-l-[#1E293B] border-r-white border-b-white',
            checked
              ? 'bg-[#07192E] shadow-[inset_0_0_10px_rgba(0,240,255,0.65),0_0_12px_rgba(0,240,255,0.4)]'
              : 'bg-[#1E2436]'
          )}
        >
          <span
            style={{ fontFamily: "'Silkscreen', monospace" }}
            className={cn(
              'absolute text-[9px] font-bold tracking-tighter',
              checked ? 'left-1.5 text-[#CCFF00]' : 'right-1.5 text-slate-400'
            )}
          >
            {checked ? 'ON' : 'OFF'}
          </span>
          <span
            className={cn(
              'inline-block h-5 w-6 rounded-[1px] transition-transform duration-150',
              'bg-gradient-to-b from-white via-[#CBD5E1] to-[#64748B]',
              'border border-t-white border-l-white border-r-[#334155] border-b-[#0F172A]',
              checked ? 'translate-x-6 shadow-[0_0_8px_#00F0FF]' : 'translate-x-0'
            )}
          />
        </button>
        {label && (
          <span
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            className="text-xs font-bold uppercase tracking-wider text-[#E2F1FF]"
          >
            {label}
          </span>
        )}
      </label>
    );
  }

  // 100% 3D Body-Built Naiwa Switch:
  // Track is a real 3-slice 3D Naiwa body (coal-paw belly strip when OFF -> moss-olive 3D Naiwa body when ON),
  // with the 3D Naiwa head rolling across its own belly!
  return (
    <label className={cn('inline-flex items-center gap-3 cursor-pointer select-none group', className)}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => {
          playMoltSfx(checked ? 'pop' : 'laugh', skin);
          onCheckedChange(!checked);
        }}
        className="relative inline-flex items-center h-11 w-28 bg-transparent border-0 p-0 cursor-pointer focus:outline-none drop-shadow-[0_6px_10px_rgba(115,76,18,0.24)]"
      >
        <img
          src={checked ? '/assets/ui-btn-sage-left.png' : '/assets/ui-paw-cap-left.png'}
          alt=""
          aria-hidden="true"
          className="h-full w-auto shrink-0 block pointer-events-none z-10"
        />
        <span
          style={{
            backgroundImage: checked
              ? 'url(/assets/ui-btn-sage-mid.png)'
              : 'url(/assets/ui-paw-belly-mid.png)',
            backgroundSize: '100% 100%',
          }}
          className="relative h-full flex-1 -mx-[2px] flex items-center"
        >
          <span
            className={cn(
              'relative inline-flex h-8 w-8 items-center justify-center transition-transform duration-200 ease-out z-20',
              checked ? 'translate-x-7' : 'translate-x-0'
            )}
          >
            <img
              src={checked ? '/assets/naiwa-chaos.png' : '/assets/ui-knob-head.png'}
              alt=""
              className={cn(
                'w-8 h-8 object-contain drop-shadow-[0_3px_6px_rgba(90,55,10,0.35)]',
                checked && 'animate-molt-wiggle scale-110'
              )}
            />
          </span>
        </span>
        <img
          src={checked ? '/assets/ui-btn-sage-right.png' : '/assets/ui-paw-cap-left.png'}
          alt=""
          aria-hidden="true"
          className={cn(
            'h-full w-auto shrink-0 block pointer-events-none z-10',
            !checked && 'scale-x-[-1]'
          )}
        />
      </button>
      {label && (
        <span className="text-sm font-black text-[#3D290C]">
          {label}{' '}
          <span className="text-xs font-bold text-[#7A5C32]">
            ({checked ? '◉_o 瞳孔地震中' : '捧肚呆立'})
          </span>
        </span>
      )}
    </label>
  );
}
