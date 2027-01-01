import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { playMoltSfx } from './sfx';
import { NaiwaBodyButtonFrame } from './naiwa-frames';

/* ============================================================================
 * 1. MoltNavbar — 100% 3-Slice 3D Stretched Horizontal Naiwa Body Navbar!
 * ========================================================================== */
export interface MoltNavbarProps {
  skin?: MoltSkin;
  brand: string;
  links: { id: string; label: string; active?: boolean; onClick?: () => void }[];
  rightSlot?: React.ReactNode;
  className?: string;
}

export function MoltNavbar({
  skin: skinOverride,
  brand,
  links,
  rightSlot,
  className,
}: MoltNavbarProps) {
  const skin = useMoltSkin(skinOverride);

  if (skin === 'slop') {
    return (
      <nav className={cn('flex items-center justify-between px-5 py-3 rounded-xl bg-white border border-slate-200 shadow-sm', className)}>
        <div className="flex items-center gap-6">
          <span className="font-semibold text-sm text-slate-900">{brand}</span>
          <div className="hidden sm:flex items-center gap-4">
            {links.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={l.onClick}
                className={cn('text-xs font-medium cursor-pointer', l.active ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900')}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
        <div>{rightSlot}</div>
      </nav>
    );
  }

  if (skin === 'y2k') {
    return (
      <nav
        className={cn(
          'flex flex-wrap items-center justify-between gap-3 px-3 py-2 rounded-[2px]',
          'bg-gradient-to-b from-[#E2E8F0] via-[#CBD5E1] to-[#94A3B8] text-[#090D1E]',
          'border-2 border-t-white border-l-white border-r-[#334155] border-b-[#0F172A] shadow-[0_6px_20px_rgba(0,240,255,0.2)]',
          className
        )}
      >
        <div className="flex items-center gap-2">
          <span
            style={{ fontFamily: "'Silkscreen', 'JetBrains Mono', monospace" }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-[#00F0FF] to-[#FF2A85] text-white text-xs font-bold border border-black shadow-sm"
          >
            ★ {brand}
          </span>
          <div className="flex flex-wrap items-center gap-1">
            {links.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={l.onClick}
                className={cn(
                  'px-2.5 py-1 text-[11px] font-mono font-bold uppercase cursor-pointer transition-all',
                  l.active
                    ? 'bg-[#090E24] text-[#CCFF00] border border-t-slate-800 border-l-slate-800 border-r-white border-b-white'
                    : 'text-[#0F172A] hover:bg-white/50 border border-transparent'
                )}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">{rightSlot}</div>
      </nav>
    );
  }

  // 100% 3-Slice 3D Lying Naiwa Body Navbar (Left Head + Stretched Belly Links + Right `×` Butt)!
  return (
    <nav
      className={cn(
        'relative flex items-stretch w-full select-none drop-shadow-[0_10px_20px_rgba(115,76,18,0.24)]',
        className
      )}
    >
      <img
        src="/assets/ui-btn-head-left.png"
        alt=""
        aria-hidden="true"
        className="w-16 sm:w-20 h-auto object-fill shrink-0 block pointer-events-none z-10"
      />
      <div
        style={{
          backgroundImage: 'url(/assets/ui-btn-belly-mid.png)',
          backgroundSize: '100% 100%',
        }}
        className="flex-1 min-w-0 -mx-[2px] py-3.5 px-2 flex flex-wrap items-center justify-between gap-2"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-black text-sm text-[#3D290C] mr-1">{brand}</span>
          {links.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={l.onClick}
              className={cn(
                'px-2.5 py-1 rounded-lg text-xs font-black transition-all cursor-pointer',
                l.active
                  ? 'bg-[#4E3922] text-[#FAF2DF] shadow-sm'
                  : 'text-[#6E5023] hover:text-[#2E1F10] hover:bg-[#E8D8B8]/55'
              )}
            >
              {l.label}
            </button>
          ))}
        </div>
        <div className="shrink-0">{rightSlot}</div>
      </div>
      <img
        src="/assets/ui-btn-butt-right.png"
        alt=""
        aria-hidden="true"
        className="w-16 sm:w-20 h-auto object-fill shrink-0 block pointer-events-none z-10"
      />
    </nav>
  );
}

/* ============================================================================
 * 2. MoltBreadcrumb — 3D Paper-Doll Arm-Linked Naiwa Trail (`ui-paper-doll-link.png`)!
 * ========================================================================== */
export function MoltBreadcrumb({
  skin: skinOverride,
  items,
  className,
}: {
  skin?: MoltSkin;
  items: { label: string; href?: string }[];
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

  if (skin === 'y2k') {
    return (
      <div className={cn('inline-flex items-center flex-wrap gap-1.5 px-3 py-1 bg-[#050918] border border-[#1E3A5F] font-mono text-xs text-[#00F0FF]', className)}>
        <span className="text-[#FF2A85] font-bold">C:\&gt;</span>
        {items.map((it, idx) => (
          <React.Fragment key={idx}>
            <span className={cn(idx === items.length - 1 ? 'text-[#CCFF00] font-bold' : 'text-[#94A3B8] hover:text-white cursor-pointer')}>
              {it.label.toUpperCase()}
            </span>
            {idx < items.length - 1 && <span className="text-[#00F0FF]">\</span>}
          </React.Fragment>
        ))}
      </div>
    );
  }

  if (skin === 'slop') {
    return (
      <div className={cn('inline-flex items-center gap-1.5 text-xs text-slate-500', className)}>
        {items.map((it, idx) => (
          <React.Fragment key={idx}>
            <span className={cn(idx === items.length - 1 && 'text-slate-900 font-medium')}>{it.label}</span>
            {idx < items.length - 1 && <ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
          </React.Fragment>
        ))}
      </div>
    );
  }

  return (
    <div className={cn('inline-flex items-center flex-wrap gap-1 select-none', className)}>
      {items.map((it, idx) => {
        const last = idx === items.length - 1;
        return (
          <React.Fragment key={idx}>
            <NaiwaBodyButtonFrame variant={last ? 'primary' : 'secondary'} size="xs">
              {it.label}
            </NaiwaBodyButtonFrame>
            {!last && (
              <img
                src="/assets/ui-paper-doll-link.png"
                alt=""
                aria-hidden="true"
                className="w-6 h-6 object-contain -mx-1 drop-shadow-sm"
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 3. MoltPagination — 3D Coal-Feet Kicking 3D Round Bald Naiwa Heads!
 * ========================================================================== */
export function MoltPagination({
  skin: skinOverride,
  page,
  totalPages,
  onPageChange,
  className,
}: {
  skin?: MoltSkin;
  page: number;
  totalPages: number;
  onPageChange: (next: number) => void;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  if (skin === 'naiwa') {
    return (
      <div className={cn('inline-flex items-center gap-1.5 select-none', className)}>
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => {
            playMoltSfx('stomp', skin);
            onPageChange(Math.max(1, page - 1));
          }}
          className="relative h-9 px-2 bg-transparent border-0 cursor-pointer disabled:opacity-35 transition-transform active:-translate-x-1 focus:outline-none"
          title="左脚踢回上一页"
        >
          <img src="/assets/ui-foot-kick.png" alt="Prev" className="h-7 w-auto object-contain scale-x-[-1] drop-shadow-sm" />
        </button>

        {pages.map((p) => {
          const active = p === page;
          return (
            <button
              key={p}
              type="button"
              onClick={() => {
                playMoltSfx('pop', skin);
                onPageChange(p);
              }}
              className={cn(
                'relative w-10 h-10 bg-transparent border-0 p-0 cursor-pointer transition-transform focus:outline-none',
                active ? 'scale-[1.15] -translate-y-0.5' : 'opacity-75 hover:opacity-100 hover:scale-105'
              )}
            >
              <img
                src="/assets/ui-knob-head.png"
                alt=""
                aria-hidden="true"
                className={cn(
                  'w-full h-full object-contain drop-shadow-[0_4px_8px_rgba(115,76,18,0.28)]',
                  active && 'scale-[1.12]'
                )}
              />
              <span
                className={cn(
                  'absolute inset-0 flex items-center justify-center text-[11px] font-black',
                  active
                    ? 'text-[#FAF2DF] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
                    : 'text-[#3D290C] bg-[#FAF2DF]/75 rounded-full m-2.5'
                )}
              >
                {p}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => {
            playMoltSfx('stomp', skin);
            onPageChange(Math.min(totalPages, page + 1));
          }}
          className="relative h-9 px-2 bg-transparent border-0 cursor-pointer disabled:opacity-35 transition-transform active:translate-x-1 focus:outline-none"
          title="右脚踢向下一页"
        >
          <img src="/assets/ui-foot-kick.png" alt="Next" className="h-7 w-auto object-contain drop-shadow-sm" />
        </button>
      </div>
    );
  }

  return (
    <div className={cn('inline-flex items-center gap-1.5', className)}>
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(Math.max(1, page - 1))}
        className={cn(
          'px-3 py-1.5 text-xs font-bold disabled:opacity-40 cursor-pointer transition-all',
          skin === 'y2k' && 'rounded-[2px] font-mono bg-gradient-to-b from-white to-[#94A3B8] text-black border border-white',
          skin === 'slop' && 'rounded-md bg-white border border-slate-200 text-slate-600'
        )}
      >
        Prev
      </button>

      {pages.map((p) => {
        const active = p === page;
        return (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            className={cn(
              'w-8 h-8 text-xs font-bold cursor-pointer transition-all',
              skin === 'y2k' &&
                (active
                  ? 'rounded-[2px] font-mono bg-[#00F0FF] text-black border border-white shadow-[0_0_10px_#00F0FF]'
                  : 'rounded-[2px] font-mono bg-[#0C122B] text-[#94A3B8] border border-[#28386E] hover:text-white'),
              skin === 'slop' &&
                (active ? 'rounded-md bg-indigo-600 text-white' : 'rounded-md bg-white border border-slate-200 text-slate-600 hover:bg-slate-50')
            )}
          >
            {p}
          </button>
        );
      })}

      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        className={cn(
          'px-3 py-1.5 text-xs font-bold disabled:opacity-40 cursor-pointer transition-all',
          skin === 'y2k' && 'rounded-[2px] font-mono bg-gradient-to-b from-white to-[#94A3B8] text-black border border-white',
          skin === 'slop' && 'rounded-md bg-white border border-slate-200 text-slate-600'
        )}
      >
        Next
      </button>
    </div>
  );
}

/* ============================================================================
 * 4. MoltAccordion — 3D Stacked Fat Belly Rolls (`ui-jaw-top` + `ui-chin-roll` + `ui-card-torso-bottom`)!
 * ========================================================================== */
export interface MoltAccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export function MoltAccordion({
  skin: skinOverride,
  items,
  defaultOpenId,
  className,
}: {
  skin?: MoltSkin;
  items: MoltAccordionItem[];
  defaultOpenId?: string;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  if (skin === 'naiwa') {
    return (
      <div className={cn('w-full flex flex-col items-center select-none', className)}>
        <img
          src="/assets/ui-jaw-top.png"
          alt=""
          aria-hidden="true"
          className="w-40 h-auto block -mb-2 z-20 pointer-events-none drop-shadow-sm"
        />
        <div className="w-full space-y-1.5">
          {items.map((it) => {
            const isOpen = openId === it.id;
            return (
              <div key={it.id} className="w-full flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => {
                    playMoltSfx('duang', skin);
                    setOpenId(isOpen ? null : it.id);
                  }}
                  style={{
                    backgroundImage: 'url(/assets/ui-chin-roll.png)',
                    backgroundSize: '100% 100%',
                  }}
                  className="w-full py-3 px-6 flex items-center justify-between text-xs sm:text-sm font-black text-[#3D290C] cursor-pointer drop-shadow-[0_5px_10px_rgba(120,78,16,0.22)] hover:scale-[1.01] transition-transform focus:outline-none"
                >
                  <span className="px-3 py-0.5 rounded-full bg-[#FAF2DF]/90 shadow-sm truncate">
                    {it.title}
                  </span>
                  <ChevronDown
                    className={cn(
                      'w-4 h-4 shrink-0 ml-2 transition-transform duration-200',
                      isOpen && 'rotate-180'
                    )}
                  />
                </button>
                {isOpen && (
                  <div
                    style={{
                      backgroundImage: 'url(/assets/ui-card-torso-mid.png)',
                      backgroundSize: '100% 100%',
                    }}
                    className="w-[92%] -mt-1 px-[10%] py-3.5 text-xs font-bold text-[#4E3922] leading-relaxed animate-molt-pop"
                  >
                    {it.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <img
          src="/assets/ui-card-torso-bottom.png"
          alt=""
          aria-hidden="true"
          className="w-[92%] max-h-14 object-fill block -mt-1 pointer-events-none drop-shadow-sm"
        />
      </div>
    );
  }

  return (
    <div className={cn('space-y-2.5 w-full', className)}>
      {items.map((it) => {
        const isOpen = openId === it.id;
        return (
          <div
            key={it.id}
            className={cn(
              'overflow-hidden transition-all',
              skin === 'y2k' && 'rounded-[2px] bg-[#090E22] border border-[#263875]',
              skin === 'slop' && 'rounded-xl bg-white border border-slate-200'
            )}
          >
            <button
              type="button"
              onClick={() => {
                playMoltSfx('pop', skin);
                setOpenId(isOpen ? null : it.id);
              }}
              className={cn(
                'w-full flex items-center justify-between px-4 py-3 text-left text-xs sm:text-sm font-bold cursor-pointer transition-colors',
                skin === 'y2k' && 'font-mono text-[#00F0FF] hover:bg-[#111B3E]',
                skin === 'slop' && 'text-slate-800 font-medium hover:bg-slate-50'
              )}
            >
              <span className="flex items-center gap-2">
                {skin === 'y2k' && <span className="text-[#CCFF00]">{isOpen ? '[-]' : '[+]'}</span>}
                {it.title}
              </span>
              <ChevronDown className={cn('w-4 h-4 shrink-0 transition-transform duration-200', isOpen && 'rotate-180')} />
            </button>
            {isOpen && (
              <div
                className={cn(
                  'px-4 pb-3.5 pt-2 text-xs leading-relaxed animate-molt-pop',
                  skin === 'y2k' && 'font-mono text-slate-300 border-t border-[#1C2A59]',
                  skin === 'slop' && 'text-slate-600 border-t border-slate-100'
                )}
              >
                {it.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 5. MoltStepper — 3D Standing / Stomped Naiwa Body Nodes Linked by Clay Arms!
 * ========================================================================== */
export function MoltStepper({
  skin: skinOverride,
  steps,
  currentStep,
  onStepClick,
  className,
}: {
  skin?: MoltSkin;
  steps: string[];
  currentStep: number;
  onStepClick?: (index: number) => void;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

  if (skin === 'naiwa') {
    return (
      <div className={cn('flex items-center justify-between w-full gap-1 select-none', className)}>
        {steps.map((label, idx) => {
          const done = idx < currentStep;
          const active = idx === currentStep;
          const sprite = done
            ? '/assets/ui-tofu-stomped.png'
            : active
            ? '/assets/ui-otp-naiwa.png'
            : '/assets/ui-tofu-cube.png';
          return (
            <React.Fragment key={idx}>
              <button
                type="button"
                onClick={() => {
                  playMoltSfx('pop', skin);
                  onStepClick?.(idx);
                }}
                className={cn(
                  'flex flex-col sm:flex-row items-center gap-1.5 bg-transparent border-0 p-0 cursor-pointer text-left transition-transform focus:outline-none',
                  active ? 'scale-105' : !done && 'opacity-65 hover:opacity-100'
                )}
              >
                <div className="relative w-11 h-12 shrink-0 flex items-center justify-center">
                  <img src={sprite} alt="" className="w-full h-full object-contain drop-shadow-sm" />
                  {!done && (
                    <span className="absolute top-[50%] text-[10px] font-black text-[#3D290C]">
                      {idx + 1}
                    </span>
                  )}
                </div>
                <span
                  className={cn(
                    'text-xs font-black hidden sm:inline',
                    active ? 'text-[#3D290C]' : 'text-[#7A5C32]'
                  )}
                >
                  {label}
                </span>
              </button>
              {idx < steps.length - 1 && (
                <div
                  style={{
                    backgroundImage: 'url(/assets/ui-chin-roll.png)',
                    backgroundSize: '100% 100%',
                  }}
                  className={cn('flex-1 h-3 transition-opacity', done ? 'opacity-100' : 'opacity-35')}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cn('flex items-center justify-between w-full gap-2', className)}>
      {steps.map((label, idx) => {
        const done = idx < currentStep;
        const active = idx === currentStep;
        return (
          <React.Fragment key={idx}>
            <button
              type="button"
              onClick={() => onStepClick?.(idx)}
              className="flex items-center gap-2 group cursor-pointer text-left"
            >
              <span
                className={cn(
                  'w-7 h-7 flex items-center justify-center text-xs font-bold shrink-0 transition-all',
                  skin === 'y2k' &&
                    cn(
                      'rounded-[2px] font-mono border',
                      done && 'bg-[#CCFF00] text-black border-white',
                      active && 'bg-[#00F0FF] text-black border-white shadow-[0_0_10px_#00F0FF]',
                      !done && !active && 'bg-[#0B1126] text-slate-500 border-[#28386E]'
                    ),
                  skin === 'slop' &&
                    cn(
                      'rounded-full',
                      done && 'bg-indigo-600 text-white',
                      active && 'border-2 border-indigo-600 text-indigo-600 bg-indigo-50',
                      !done && !active && 'bg-slate-100 text-slate-400'
                    )
                )}
              >
                {done ? <Check className="w-3.5 h-3.5" /> : idx + 1}
              </span>
              <span
                className={cn(
                  'text-xs font-bold hidden sm:inline',
                  skin === 'y2k' && cn('font-mono uppercase', active ? 'text-[#00F0FF]' : 'text-slate-500'),
                  skin === 'slop' && (active ? 'text-slate-900 font-medium' : 'text-slate-400 font-normal')
                )}
              >
                {label}
              </span>
            </button>
            {idx < steps.length - 1 && (
              <div
                className={cn(
                  'flex-1 h-1 rounded-full',
                  skin === 'y2k' && (done ? 'bg-[#00F0FF] shadow-[0_0_6px_#00F0FF]' : 'bg-[#1A254B]'),
                  skin === 'slop' && (done ? 'bg-indigo-600' : 'bg-slate-200')
                )}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
