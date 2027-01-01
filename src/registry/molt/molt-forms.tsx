import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { playMoltSfx } from './sfx';
import { NaiwaMouthChevron } from './molt-naiwa-primitives';
import { NaiwaBellyBoxFrame, NaiwaBodyButtonFrame, NaiwaSausageFrame } from './naiwa-frames';

/* ============================================================================
 * 1. MoltTextarea — 100% 3D Swallowed-Screen Torso Pad (`ui-swallowed-screen.png`)
 * ========================================================================== */
export interface MoltTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  skin?: MoltSkin;
  label?: string;
  maxCount?: number;
}

export function MoltTextarea({
  skin: skinOverride,
  label,
  maxCount,
  value,
  onFocus,
  onBlur,
  className,
  ...props
}: MoltTextareaProps) {
  const skin = useMoltSkin(skinOverride);
  const [focused, setFocused] = useState(false);
  const len = typeof value === 'string' ? value.length : 0;

  if (skin !== 'naiwa') {
    return (
      <div className="w-full">
        {(label || maxCount) && (
          <div className="flex items-center justify-between mb-1.5">
            {label && (
              <label
                className={cn(
                  'text-xs font-bold',
                  skin === 'y2k' && 'font-mono uppercase text-[#00F0FF]',
                  skin === 'slop' && 'font-medium text-slate-600'
                )}
              >
                {skin === 'y2k' ? `> ${label}` : label}
              </label>
            )}
            {maxCount && (
              <span className="text-[11px] font-mono opacity-65">
                {len}/{maxCount}
              </span>
            )}
          </div>
        )}
        <textarea
          value={value}
          maxLength={maxCount}
          onFocus={onFocus}
          onBlur={onBlur}
          className={cn(
            'w-full min-h-[92px] p-3.5 text-sm transition-all resize-y',
            skin === 'y2k' &&
              'rounded-[2px] bg-[#050814] font-mono text-[#CCFF00] placeholder:text-[#475569] border-2 border-t-[#0F172A] border-l-[#0F172A] border-r-[#94A3B8] border-b-[#CBD5E1] shadow-[inset_0_2px_8px_rgba(0,0,0,0.85)] focus:outline-none focus:border-[#00F0FF]',
            skin === 'slop' &&
              'rounded-lg bg-white text-slate-800 placeholder:text-slate-400 border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20',
            className
          )}
          {...props}
        />
      </div>
    );
  }

  return (
    <div className="w-full select-none">
      {(label || maxCount) && (
        <div className="flex items-center justify-between px-4 mb-1">
          {label && <span className="text-xs font-black text-[#3D290C]">{label}</span>}
          {maxCount && (
            <NaiwaBodyButtonFrame variant="secondary" size="xs">
              肚量 {len}/{maxCount}
            </NaiwaBodyButtonFrame>
          )}
        </div>
      )}
      <div
        className={cn(
          'relative w-full aspect-[760/402] max-h-[290px] mx-auto transition-transform duration-200',
          focused && 'scale-[1.01]'
        )}
      >
        <img
          src="/assets/ui-swallowed-screen.png"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-fill block pointer-events-none drop-shadow-[0_14px_24px_rgba(120,78,16,0.28)]"
        />
        <textarea
          value={value}
          maxLength={maxCount}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          className={cn(
            'absolute left-[18.5%] right-[18.5%] top-[27.5%] bottom-[25.5%] w-[63%] h-[47%] p-2.5 sm:p-3 bg-transparent text-xs sm:text-sm font-bold text-[#3D290C] placeholder:text-[#A3875C] resize-none focus:outline-none overflow-y-auto',
            className
          )}
          {...props}
        />
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. MoltSelect — 3D Sausage-Body Trigger + 3D Dislocated Upper/Lower Jaw Mouth Menu!
 * ========================================================================== */
export interface MoltSelectOption {
  value: string;
  label: string;
  badge?: string;
}

export function MoltSelect({
  skin: skinOverride,
  label,
  value,
  onChange,
  options,
  className,
}: {
  skin?: MoltSkin;
  label?: string;
  value: string;
  onChange: (val: string) => void;
  options: MoltSelectOption[];
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className={cn('relative w-full', open && 'z-40', className)}>
      {label && (
        <label
          className={cn(
            'block text-xs font-bold mb-1',
            skin === 'naiwa' && 'text-[#3D290C] font-black pl-2',
            skin === 'y2k' && 'font-mono uppercase text-[#00F0FF] mb-1.5',
            skin === 'slop' && 'font-medium text-slate-600 mb-1.5'
          )}
        >
          {skin === 'y2k' ? `> ${label}` : label}
        </label>
      )}

      {skin === 'naiwa' ? (
        <div
          role="button"
          tabIndex={0}
          onClick={() => {
            playMoltSfx('jaw', skin);
            setOpen((o) => !o);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setOpen((o) => !o);
            }
          }}
          className="cursor-pointer focus:outline-none"
        >
          <NaiwaSausageFrame size="md" focused={open}>
            <div className="w-full flex items-center justify-between gap-1.5 min-w-0">
              <span className="text-xs font-black text-[#3D290C] truncate">{selected?.label}</span>
              <div className="flex items-center gap-1 shrink-0">
                {selected?.badge && (
                  <span className="text-[10px] font-bold px-2 py-0.2 rounded bg-[#4E3922] text-[#FAF2DF]">
                    {selected.badge}
                  </span>
                )}
                <NaiwaMouthChevron open={open} />
              </div>
            </div>
          </NaiwaSausageFrame>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            playMoltSfx('jaw', skin);
            setOpen((o) => !o);
          }}
          className={cn(
            'w-full flex items-center justify-between gap-2 px-4 py-2.5 text-sm text-left cursor-pointer transition-all',
            skin === 'y2k' &&
              'rounded-[2px] bg-[#050814] font-mono text-[#CCFF00] border-2 border-t-[#0F172A] border-l-[#0F172A] border-r-[#94A3B8] border-b-[#CBD5E1]',
            skin === 'slop' &&
              'rounded-lg bg-white text-slate-800 border border-slate-200 shadow-sm'
          )}
        >
          <span className="truncate flex items-center gap-2 min-w-0">
            <span className="truncate">{selected?.label}</span>
            {selected?.badge && (
              <span
                className={cn(
                  'text-[10px] px-2 py-0.5 rounded-full shrink-0',
                  skin === 'y2k' && 'bg-[#00F0FF]/20 text-[#00F0FF] rounded-[2px]',
                  skin === 'slop' && 'bg-slate-100 text-slate-600'
                )}
              >
                {selected.badge}
              </span>
            )}
          </span>
          <span
            className={cn(
              'w-6 h-6 flex items-center justify-center shrink-0 transition-transform',
              open && 'rotate-180',
              skin === 'y2k' && 'bg-gradient-to-b from-white to-[#94A3B8] text-black border border-white'
            )}
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </span>
        </button>
      )}

      {open &&
        (skin === 'naiwa' ? (
          /* 3D Dislocated Jaw Mouth Dropdown: Upper Teeth -> Dark Throat -> Coal-Hands Lower Jaw! */
          <div className="absolute left-0 right-0 mt-1 z-50 origin-top animate-molt-pop drop-shadow-[0_18px_32px_rgba(90,55,10,0.38)]">
            <img
              src="/assets/ui-jaw-top.png"
              alt=""
              aria-hidden="true"
              className="w-full h-auto block pointer-events-none select-none"
            />
            <div className="mx-[7.5%] -my-[1px] max-h-56 overflow-y-auto bg-[#2D1412] border-x-[6px] border-[#E09B18] p-2 space-y-1">
              {options.map((opt) => {
                const active = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      playMoltSfx('pop', skin);
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={cn(
                      'w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer transition-colors text-left',
                      active
                        ? 'bg-[#F2B830] text-[#2B1B06] shadow-sm'
                        : 'bg-[#FAF2DF] text-[#3D290C] hover:bg-[#FCE6A6]'
                    )}
                  >
                    <span>{opt.label}</span>
                    {active && <span className="text-[10px] font-black">含在嘴里 ✓</span>}
                  </button>
                );
              })}
            </div>
            <img
              src="/assets/ui-jaw-bottom.png"
              alt=""
              aria-hidden="true"
              className="w-full h-auto block pointer-events-none select-none"
            />
          </div>
        ) : (
          <div
            className={cn(
              'absolute left-0 right-0 mt-1.5 z-50 max-h-60 overflow-y-auto origin-top animate-molt-pop',
              skin === 'y2k' &&
                'rounded-[2px] p-1 bg-[#0A0F24] border-2 border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.35)]',
              skin === 'slop' && 'rounded-xl p-1 bg-white border border-slate-200 shadow-lg'
            )}
          >
            {options.map((opt) => {
              const active = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    playMoltSfx('pop', skin);
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={cn(
                    'w-full flex items-center justify-between px-3 py-2 text-xs cursor-pointer transition-colors text-left',
                    skin === 'y2k' &&
                      cn(
                        'font-mono',
                        active ? 'bg-[#00F0FF] text-black font-bold' : 'text-[#E2F1FF] hover:bg-[#16224C]'
                      ),
                    skin === 'slop' &&
                      cn(
                        'rounded-lg',
                        active ? 'bg-indigo-50 text-indigo-600 font-medium' : 'text-slate-700 hover:bg-slate-50'
                      )
                  )}
                >
                  <span>{opt.label}</span>
                  {active && <Check className="w-3.5 h-3.5" />}
                </button>
              );
            })}
          </div>
        ))}
    </div>
  );
}

/* ============================================================================
 * 3. MoltCheckbox — 100% 3D Tofu-Cube Naiwa Stomped by Coal Foot!
 * ========================================================================== */
export function MoltCheckbox({
  skin: skinOverride,
  checked,
  onCheckedChange,
  label,
  description,
  className,
}: {
  skin?: MoltSkin;
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
  label: string;
  description?: string;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

  if (skin === 'naiwa') {
    return (
      <label className={cn('inline-flex items-center gap-3 cursor-pointer select-none group', className)}>
        <button
          type="button"
          role="checkbox"
          aria-checked={checked}
          onClick={() => {
            playMoltSfx(checked ? 'pop' : 'stomp', skin);
            onCheckedChange(!checked);
          }}
          className="relative w-12 h-12 shrink-0 bg-transparent border-0 p-0 cursor-pointer focus:outline-none transition-transform active:scale-90"
        >
          <img
            src="/assets/ui-tofu-cube.png"
            alt=""
            className={cn(
              'absolute inset-0 w-full h-full object-contain drop-shadow-[0_5px_9px_rgba(115,76,18,0.28)] transition-opacity duration-150',
              checked ? 'opacity-0' : 'opacity-100 group-hover:scale-105'
            )}
          />
          <img
            src="/assets/ui-tofu-stomped.png"
            alt=""
            className={cn(
              'absolute inset-0 w-full h-full object-contain drop-shadow-[0_5px_9px_rgba(115,76,18,0.28)] transition-opacity duration-150',
              checked ? 'opacity-100' : 'opacity-0'
            )}
          />
        </button>
        <div>
          <div className="text-xs sm:text-sm font-black text-[#3D290C]">{label}</div>
          {description && <p className="text-xs font-bold text-[#7A5C32] mt-0.5">{description}</p>}
        </div>
      </label>
    );
  }

  return (
    <label className={cn('inline-flex items-start gap-3 cursor-pointer select-none group', className)}>
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={() => {
          playMoltSfx('pop', skin);
          onCheckedChange(!checked);
        }}
        className={cn(
          'mt-0.5 flex items-center justify-center shrink-0 transition-all duration-150 cursor-pointer',
          skin === 'y2k' &&
            cn(
              'w-5 h-5 rounded-[2px] border-2',
              checked
                ? 'bg-[#071A2C] border-[#00F0FF] text-[#CCFF00] shadow-[0_0_8px_#00F0FF]'
                : 'bg-[#050814] border-t-[#0F172A] border-l-[#0F172A] border-r-[#94A3B8] border-b-[#CBD5E1]'
            ),
          skin === 'slop' &&
            cn(
              'w-5 h-5 rounded border',
              checked ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-300'
            )
        )}
      >
        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
      </button>
      <div>
        <div
          className={cn(
            'text-xs sm:text-sm font-bold',
            skin === 'y2k' && 'font-mono text-[#E2F1FF]',
            skin === 'slop' && 'font-medium text-slate-800'
          )}
        >
          {label}
        </div>
        {description && (
          <p className={cn('text-xs mt-0.5', skin === 'y2k' ? 'font-mono text-slate-400' : 'text-slate-500')}>
            {description}
          </p>
        )}
      </div>
    </label>
  );
}

/* ============================================================================
 * 4. MoltRadioGroup — 100% 3-Slice 3D Naiwa Body Choice Rows!
 * ========================================================================== */
export interface MoltRadioOption {
  value: string;
  label: string;
  description?: string;
}

export function MoltRadioGroup({
  skin: skinOverride,
  options,
  value,
  onChange,
  className,
}: {
  skin?: MoltSkin;
  options: MoltRadioOption[];
  value: string;
  onChange: (next: string) => void;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

  if (skin === 'naiwa') {
    return (
      <div className={cn('grid grid-cols-1 sm:grid-cols-2 gap-3 w-full', className)}>
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                playMoltSfx('pop', skin);
                onChange(opt.value);
              }}
              className={cn(
                'relative flex items-stretch text-left bg-transparent border-0 p-0 cursor-pointer select-none transition-transform focus:outline-none',
                active ? '-translate-y-0.5 scale-[1.02]' : 'opacity-85 hover:opacity-100'
              )}
            >
              <img
                src={active ? '/assets/ui-btn-head-left.png' : '/assets/ui-paw-cap-left.png'}
                alt=""
                aria-hidden="true"
                className="w-14 h-auto object-fill shrink-0 block pointer-events-none z-10"
              />
              <div
                style={{
                  backgroundImage: active
                    ? 'url(/assets/ui-btn-belly-mid.png)'
                    : 'url(/assets/ui-paw-belly-mid.png)',
                  backgroundSize: '100% 100%',
                }}
                className="flex-1 min-w-0 -mx-[2px] py-3 px-2 flex flex-col justify-center"
              >
                <div className="text-xs font-black text-[#3D290C] truncate">{opt.label}</div>
                {opt.description && (
                  <div className="text-[10px] font-bold text-[#7A5C32] truncate mt-0.5">
                    {opt.description}
                  </div>
                )}
              </div>
              <img
                src={active ? '/assets/ui-btn-butt-right.png' : '/assets/ui-paw-cap-left.png'}
                alt=""
                aria-hidden="true"
                className={cn(
                  'w-14 h-auto object-fill shrink-0 block pointer-events-none z-10',
                  !active && 'scale-x-[-1]'
                )}
              />
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cn('grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full', className)}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => {
              playMoltSfx('pop', skin);
              onChange(opt.value);
            }}
            className={cn(
              'flex items-center gap-3 p-3 text-left transition-all duration-150 cursor-pointer',
              skin === 'y2k' &&
                cn(
                  'rounded-[2px] border',
                  active
                    ? 'bg-[#0E1838] border-[#00F0FF] shadow-[0_0_14px_rgba(0,240,255,0.3)]'
                    : 'bg-[#080C1D] border-[#22305F] hover:border-[#00F0FF]/50'
                ),
              skin === 'slop' &&
                cn(
                  'rounded-xl border',
                  active ? 'bg-indigo-50/60 border-indigo-500' : 'bg-white border-slate-200 hover:bg-slate-50'
                )
            )}
          >
            <span
              className={cn(
                'w-4 h-4 rounded-full flex items-center justify-center shrink-0 border',
                skin === 'y2k' &&
                  (active ? 'border-[#00F0FF] bg-[#00F0FF]' : 'border-slate-500 bg-transparent'),
                skin === 'slop' &&
                  (active ? 'border-indigo-600 bg-indigo-600' : 'border-slate-300 bg-white')
              )}
            >
              {active && (
                <span className={cn('w-1.5 h-1.5 rounded-full', skin === 'y2k' ? 'bg-black' : 'bg-white')} />
              )}
            </span>
            <div className="min-w-0">
              <div
                className={cn(
                  'text-xs font-bold',
                  skin === 'y2k' && 'font-mono text-[#00F0FF]',
                  skin === 'slop' && 'font-medium text-slate-900'
                )}
              >
                {opt.label}
              </div>
              {opt.description && <div className="text-[11px] opacity-70 mt-0.5">{opt.description}</div>}
            </div>
          </button>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 5. MoltSlider — 3D Clay Roll Body Track + Rolling 3D Naiwa Head Knob!
 * ========================================================================== */
export function MoltSlider({
  skin: skinOverride,
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '%',
  onChange,
  className,
}: {
  skin?: MoltSkin;
  label?: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  onChange: (next: number) => void;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min || 1)) * 100));

  return (
    <div className={cn('w-full select-none', className)}>
      {label && (
        <div className="flex items-center justify-between text-xs font-black mb-2">
          <span className={cn(skin === 'y2k' ? 'font-mono uppercase text-[#00F0FF]' : 'text-[#3D290C]')}>
            {label}
          </span>
          {skin === 'naiwa' ? (
            <NaiwaBodyButtonFrame variant="secondary" size="xs">
              {value}
              {unit}
            </NaiwaBodyButtonFrame>
          ) : (
            <span
              className={cn(
                'px-2.5 py-0.5 text-[11px]',
                skin === 'y2k' && 'font-mono text-[#CCFF00] bg-[#050814] border border-[#24346B]',
                skin === 'slop' && 'text-slate-600 font-medium'
              )}
            >
              {value}
              {unit}
            </span>
          )}
        </div>
      )}

      <div className="relative h-10 flex items-center">
        {skin === 'naiwa' ? (
          <>
            <div className="w-full h-3.5 rounded-full bg-[#E5D7BC] shadow-inner" />
            <div
              style={{
                width: `max(18px, ${pct}%)`,
                backgroundImage: 'url(/assets/ui-chin-roll.png)',
                backgroundSize: '100% 100%',
              }}
              className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-5 drop-shadow-sm"
            />
            <div
              style={{ left: `calc(${pct}% - 20px)` }}
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center z-20"
            >
              <img
                src="/assets/ui-knob-head.png"
                alt=""
                style={{ transform: `rotate(${(pct - 50) * 1.4}deg)` }}
                className="w-full h-full object-contain drop-shadow-[0_5px_9px_rgba(115,76,18,0.35)]"
              />
            </div>
          </>
        ) : (
          <>
            <div
              className={cn(
                'w-full overflow-hidden',
                skin === 'y2k' && 'h-2.5 rounded-[2px] bg-[#040713] border border-[#2C3E7A]',
                skin === 'slop' && 'h-2 rounded-full bg-slate-200'
              )}
            >
              <div
                style={{ width: `${pct}%` }}
                className={cn(
                  'relative h-full',
                  skin === 'y2k' && 'bg-gradient-to-r from-[#00F0FF] to-[#FF2A85] shadow-[0_0_10px_#00F0FF]',
                  skin === 'slop' && 'bg-indigo-600'
                )}
              />
            </div>
            <div
              style={{ left: `calc(${pct}% - 10px)` }}
              className={cn(
                'pointer-events-none absolute top-1/2 -translate-y-1/2',
                skin === 'y2k' &&
                  'w-4 h-6 rounded-[2px] bg-gradient-to-b from-white via-[#CBD5E1] to-[#64748B] border border-t-white border-l-white border-r-slate-800 border-b-slate-900 shadow-[0_0_10px_rgba(0,240,255,0.5)]',
                skin === 'slop' && 'w-5 h-5 rounded-full bg-white border-2 border-indigo-600 shadow'
              )}
            />
          </>
        )}

        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize m-0 z-30"
        />
      </div>
    </div>
  );
}

/* ============================================================================
 * 6. MoltOTPInput — Row of Chubby 3D Standing Belly-Board Naiwas!
 * ========================================================================== */
export function MoltOTPInput({
  skin: skinOverride,
  length = 4,
  value,
  onChange,
  className,
}: {
  skin?: MoltSkin;
  length?: number;
  value: string;
  onChange: (code: string) => void;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);
  const chars = Array.from({ length }, (_, i) => value[i] || '');

  const setChar = (index: number, ch: string) => {
    const clean = ch.replace(/\s/g, '').slice(-1);
    const next = [...chars];
    next[index] = clean;
    onChange(next.join(''));
    if (clean) {
      playMoltSfx('pop', skin);
      if (index < length - 1) refs.current[index + 1]?.focus();
    }
  };

  if (skin !== 'naiwa') {
    return (
      <div className={cn('inline-flex items-center gap-2', className)}>
        {chars.map((c, idx) => (
          <input
            key={idx}
            ref={(el) => {
              refs.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={c}
            onChange={(e) => setChar(idx, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !c && idx > 0) refs.current[idx - 1]?.focus();
            }}
            onPaste={(e) => {
              e.preventDefault();
              const pasted = e.clipboardData.getData('text').replace(/\s/g, '').slice(0, length);
              onChange(pasted);
            }}
            className={cn(
              'w-10 h-12 text-center text-base font-black transition-all',
              skin === 'y2k' &&
                'rounded-[2px] bg-[#040714] font-mono text-[#CCFF00] border-2 border-[#00F0FF]/60 shadow-[inset_0_0_8px_rgba(0,240,255,0.2)] focus:outline-none focus:border-[#FF2A85] focus:shadow-[0_0_12px_#FF2A85]',
              skin === 'slop' &&
                'rounded-lg bg-white text-slate-900 border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20'
            )}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={cn('inline-flex items-end gap-1.5 select-none', className)}>
      {chars.map((c, idx) => {
        const isFocused = focusedIdx === idx;
        return (
          <div
            key={idx}
            onClick={() => refs.current[idx]?.focus()}
            className={cn(
              'relative w-16 h-20 shrink-0 cursor-text transition-transform duration-150 ease-out',
              isFocused ? '-translate-y-1.5 scale-105' : 'hover:-translate-y-0.5'
            )}
          >
            <img
              src="/assets/ui-otp-naiwa.png?v=naiwa2"
              alt=""
              aria-hidden="true"
              className={cn(
                'w-full h-full object-contain block pointer-events-none',
                isFocused
                  ? 'drop-shadow-[0_8px_14px_rgba(185,115,10,0.42)]'
                  : 'drop-shadow-[0_5px_9px_rgba(120,78,16,0.26)]'
              )}
            />
            <input
              ref={(el) => {
                refs.current[idx] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={c}
              onFocus={() => setFocusedIdx(idx)}
              onBlur={() => setFocusedIdx((prev) => (prev === idx ? null : prev))}
              onChange={(e) => setChar(idx, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Backspace' && !c && idx > 0) refs.current[idx - 1]?.focus();
              }}
              onPaste={(e) => {
                e.preventDefault();
                const pasted = e.clipboardData.getData('text').replace(/\s/g, '').slice(0, length);
                onChange(pasted);
              }}
              aria-label={`验证码第 ${idx + 1} 位`}
              className="absolute left-[26%] right-[26%] top-[44%] bottom-[22%] w-[48%] h-[34%] bg-transparent text-center text-sm font-black text-[#3D290C] focus:outline-none p-0 m-0"
            />
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 7. MoltTagInput — 3D Swallowed-Torso Container + Miniature 3D Naiwa Body Tag Chips!
 * ========================================================================== */
export function MoltTagInput({
  skin: skinOverride,
  tags,
  onTagsChange,
  placeholder = '输入标签回车塞进奶娃肚肚...',
  className,
}: {
  skin?: MoltSkin;
  tags: string[];
  onTagsChange: (next: string[]) => void;
  placeholder?: string;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [draft, setDraft] = useState('');
  const [focused, setFocused] = useState(false);

  const addTag = () => {
    const t = draft.trim();
    if (!t || tags.includes(t)) {
      setDraft('');
      return;
    }
    playMoltSfx('pop', skin);
    onTagsChange([...tags, t]);
    setDraft('');
  };

  if (skin === 'naiwa') {
    return (
      <NaiwaBellyBoxFrame
        focused={focused}
        showHead
        showFeet
        className={className}
        bellyClassName="flex flex-wrap items-center gap-1.5 py-1.5 px-2"
      >
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            title="点击把这只小奶娃标签吐出来"
            onClick={() => {
              playMoltSfx('spit', skin);
              onTagsChange(tags.filter((x) => x !== t));
            }}
            className="bg-transparent border-0 p-0 cursor-pointer hover:scale-105 active:scale-95 transition-transform"
          >
            <NaiwaBodyButtonFrame variant="primary" size="xs">
              <span>{t}</span>
              <span className="opacity-65 text-[10px]">×</span>
            </NaiwaBodyButtonFrame>
          </button>
        ))}
        <div className="flex-1 min-w-[120px] flex items-center gap-1">
          <input
            value={draft}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ',') {
                e.preventDefault();
                addTag();
              } else if (e.key === 'Backspace' && !draft && tags.length > 0) {
                onTagsChange(tags.slice(0, -1));
              }
            }}
            placeholder={placeholder}
            className="w-full bg-transparent px-2 py-1 text-xs font-bold text-[#3D290C] placeholder:text-[#9E8256] focus:outline-none"
          />
          {draft.trim() && (
            <button
              type="button"
              onClick={addTag}
              className="p-1 rounded bg-[#4E3922] text-[#FAF2DF] cursor-pointer"
            >
              <Plus className="w-3 h-3" />
            </button>
          )}
        </div>
      </NaiwaBellyBoxFrame>
    );
  }

  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-1.5 p-2 transition-all',
        skin === 'y2k' &&
          'rounded-[2px] bg-[#050814] border-2 border-t-[#0F172A] border-l-[#0F172A] border-r-[#94A3B8] border-b-[#CBD5E1]',
        skin === 'slop' && 'rounded-lg bg-white border border-slate-200',
        className
      )}
    >
      {tags.map((t) => (
        <span
          key={t}
          className={cn(
            'inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-bold',
            skin === 'y2k' && 'rounded-[2px] font-mono bg-[#101C42] text-[#00F0FF] border border-[#00F0FF]/60',
            skin === 'slop' && 'rounded-md bg-indigo-50 text-indigo-700 font-medium'
          )}
        >
          <span>{t}</span>
          <button
            type="button"
            onClick={() => onTagsChange(tags.filter((x) => x !== t))}
            className="opacity-65 hover:opacity-100 cursor-pointer"
          >
            ×
          </button>
        </span>
      ))}
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            addTag();
          }
        }}
        placeholder={placeholder}
        className={cn(
          'flex-1 min-w-[120px] bg-transparent px-2 py-1 text-xs focus:outline-none',
          skin === 'y2k' ? 'font-mono text-[#CCFF00]' : 'text-slate-800'
        )}
      />
    </div>
  );
}
