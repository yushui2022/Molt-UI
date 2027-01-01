import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { playMoltSfx } from './sfx';
import { Naiwa3DToken } from './molt-naiwa-primitives';

/* ============================================================================
 * 1. MoltNavbar — Complete App Navigation Bar / Millennium OS Taskbar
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

  return (
    <nav
      className={cn(
        'flex flex-wrap items-center justify-between gap-3 px-5 py-2.5 rounded-full',
        'bg-[#FFFDF8]/95 border border-[#EED394] shadow-[0_10px_28px_-8px_rgba(220,155,25,0.22),inset_0_2px_0_#FFFFFF]',
        className
      )}
    >
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Naiwa3DToken size="md" mood="laugh" />
          <span
            style={{ fontFamily: "'Fredoka', 'PingFang SC', sans-serif" }}
            className="font-black text-sm text-[#4A3510]"
          >
            {brand}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1">
          {links.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={l.onClick}
              className={cn(
                'px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer',
                l.active
                  ? 'bg-gradient-to-b from-[#FFE57F] to-[#FFB800] text-[#4A3208] shadow-sm'
                  : 'text-[#856638] hover:text-[#4A3510] hover:bg-[#FFF3CC]/60'
              )}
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

/* ============================================================================
 * 2. MoltBreadcrumb — Soft Custard Trail / DOS Cyber Path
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
    <div
      className={cn(
        'inline-flex items-center flex-wrap gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF8E3] border border-[#EED59A] text-xs font-bold text-[#7A5B2E]',
        className
      )}
    >
      {items.map((it, idx) => {
        const last = idx === items.length - 1;
        return (
          <React.Fragment key={idx}>
            <span
              className={cn(
                last
                  ? 'px-2.5 py-0.5 rounded-full bg-[#FFE074] text-[#4A3208]'
                  : 'hover:text-[#4A3510] cursor-pointer'
              )}
            >
              {it.label}
            </span>
            {!last && <span className="text-[#D4AE5C]">•</span>}
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 3. MoltPagination — Interactive Page Switcher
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

  return (
    <div className={cn('inline-flex items-center gap-1.5', className)}>
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(Math.max(1, page - 1))}
        className={cn(
          'px-3 py-1.5 text-xs font-bold disabled:opacity-40 cursor-pointer transition-all',
          skin === 'naiwa' &&
            'rounded-full bg-white border border-[#EAD096] text-[#5C4014] shadow-[0_2.5px_0_0_#DEC089] active:translate-y-0.5',
          skin === 'y2k' &&
            'rounded-[2px] font-mono bg-gradient-to-b from-white to-[#94A3B8] text-black border border-white',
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
              skin === 'naiwa' &&
                (active
                  ? 'rounded-full bg-gradient-to-b from-[#FFE57F] via-[#FFC928] to-[#FFA800] text-[#4A3208] shadow-[0_3px_0_0_#E08900]'
                  : 'rounded-full bg-[#FFFDF7] border border-[#EFE0B9] text-[#7A5B2E] hover:bg-[#FFF2C2]'),
              skin === 'y2k' &&
                (active
                  ? 'rounded-[2px] font-mono bg-[#00F0FF] text-black border border-white shadow-[0_0_10px_#00F0FF]'
                  : 'rounded-[2px] font-mono bg-[#0C122B] text-[#94A3B8] border border-[#28386E] hover:text-white'),
              skin === 'slop' &&
                (active
                  ? 'rounded-md bg-indigo-600 text-white'
                  : 'rounded-md bg-white border border-slate-200 text-slate-600 hover:bg-slate-50')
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
          skin === 'naiwa' &&
            'rounded-full bg-white border border-[#EAD096] text-[#5C4014] shadow-[0_2.5px_0_0_#DEC089] active:translate-y-0.5',
          skin === 'y2k' &&
            'rounded-[2px] font-mono bg-gradient-to-b from-white to-[#94A3B8] text-black border border-white',
          skin === 'slop' && 'rounded-md bg-white border border-slate-200 text-slate-600'
        )}
      >
        Next
      </button>
    </div>
  );
}

/* ============================================================================
 * 4. MoltAccordion — Collapsible Belly Folds / Cyber Registry Tree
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

  return (
    <div className={cn('space-y-2.5 w-full', className)}>
      {items.map((it) => {
        const isOpen = openId === it.id;
        return (
          <div
            key={it.id}
            className={cn(
              'overflow-hidden transition-all',
              skin === 'naiwa' &&
                'rounded-[22px] bg-[#FFFDF8] border border-[#EFD696] shadow-[0_6px_18px_-6px_rgba(210,150,25,0.16)]',
              skin === 'y2k' &&
                'rounded-[2px] bg-[#090E22] border border-[#263875]',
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
                skin === 'naiwa' && 'text-[#4A3510] hover:bg-[#FFF6DA]/70',
                skin === 'y2k' && 'font-mono text-[#00F0FF] hover:bg-[#111B3E]',
                skin === 'slop' && 'text-slate-800 font-medium hover:bg-slate-50'
              )}
            >
              <span className="flex items-center gap-2">
                {skin === 'naiwa' && (
                  <Naiwa3DToken size="sm" mood={isOpen ? 'laugh' : 'deadpan'} />
                )}
                {skin === 'y2k' && (
                  <span className="text-[#CCFF00]">{isOpen ? '[-]' : '[+]'}</span>
                )}
                {it.title}
              </span>
              <ChevronDown
                className={cn('w-4 h-4 shrink-0 transition-transform duration-200', isOpen && 'rotate-180')}
              />
            </button>
            {isOpen && (
              <div
                className={cn(
                  'px-4 pb-3.5 pt-2 text-xs leading-relaxed animate-molt-pop',
                  skin === 'naiwa' && 'text-[#7A5B2E] font-semibold border-t border-[#F6E6BE]/70',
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
 * 5. MoltStepper — Multi-Stage Progress Stepper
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
  currentStep: number; // 0-indexed
  onStepClick?: (index: number) => void;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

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
                  skin === 'naiwa' &&
                    cn(
                      'rounded-full',
                      done && 'bg-gradient-to-b from-[#7CD4A6] to-[#3B9B6C] text-white shadow-sm',
                      active &&
                        'bg-gradient-to-b from-[#FFE57F] via-[#FFC928] to-[#FFA800] text-[#4A3208] shadow-[0_3px_8px_rgba(245,158,11,0.4)] scale-110',
                      !done && !active && 'bg-[#F6EAD0] text-[#9C7D4C]'
                    ),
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
                  skin === 'naiwa' && (active ? 'text-[#4A3510]' : 'text-[#9C7D4C]'),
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
                  skin === 'naiwa' && (done ? 'bg-[#5BB98C]' : 'bg-[#EFE0BC]'),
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
