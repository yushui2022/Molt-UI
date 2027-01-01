import React, { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { NaiwaButtCloseButton } from './molt-naiwa-abstract';
import { playMoltSfx } from './sfx';

/* ============================================================================
 * 1. MoltModal (Dialog) — Unified 3D Belly Dialog (with 3D Butt `×` Close!) / Y2K OS Modal
 * ========================================================================== */
export function MoltModal({
  skin: skinOverride,
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: {
  skin?: MoltSkin;
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const skin = useMoltSkin(skinOverride);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className={cn(
          'relative w-full max-w-md animate-molt-pop',
          skin === 'naiwa' &&
            'rounded-[32px] bg-gradient-to-b from-[#FFFFFF] to-[#FFF6DC] text-[#4A3510] border-2 border-[#ECCB74] shadow-[0_28px_60px_-12px_rgba(120,80,10,0.4)] p-6 pt-7',
          skin === 'y2k' &&
            'rounded-[2px] bg-[#0B1024] text-[#E2F1FF] border-2 border-t-white border-l-white border-r-[#334155] border-b-[#0F172A] shadow-[0_0_40px_rgba(0,240,255,0.4)]',
          skin === 'slop' &&
            'rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-2xl p-6'
        )}
      >
        {skin === 'naiwa' && (
          <>
            <img
              src="/assets/naiwa-scholar.png"
              alt="Naiwa"
              className="pointer-events-none absolute -top-11 left-6 w-12 h-14 object-contain drop-shadow-[0_6px_10px_rgba(150,100,15,0.28)]"
            />
            <div className="absolute -top-10 -right-2 z-30">
              <NaiwaButtCloseButton size="sm" onClose={onClose} />
            </div>
          </>
        )}

        {skin === 'y2k' ? (
          <>
            <div className="flex items-center justify-between px-3 py-1.5 bg-gradient-to-r from-[#00F0FF] via-[#6E2CF2] to-[#FF2A85] border-b-2 border-[#1E293B]">
              <span
                style={{ fontFamily: "'Silkscreen', 'JetBrains Mono', monospace" }}
                className="text-xs font-bold text-white drop-shadow-[1px_1px_0_#000]"
              >
                {title}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="w-5 h-5 flex items-center justify-center text-xs font-bold text-white bg-[#CC0044] border border-pink-200 cursor-pointer"
              >
                ×
              </button>
            </div>
            <div className="p-5">
              {subtitle && <p className="text-xs font-mono text-[#00F0FF] mb-3">// {subtitle}</p>}
              <div className="text-sm">{children}</div>
              {footer && <div className="mt-5 flex justify-end gap-2.5">{footer}</div>}
            </div>
          </>
        ) : (
          <>
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className={cn(skin === 'naiwa' && 'pr-10')}>
                <h3
                  style={{
                    fontFamily:
                      skin === 'naiwa' ? "'Fredoka', 'PingFang SC', sans-serif" : undefined,
                  }}
                  className="text-lg font-black"
                >
                  {title}
                </h3>
                {subtitle && <p className="text-xs opacity-70 mt-0.5">{subtitle}</p>}
              </div>
              {skin === 'slop' && (
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-full bg-slate-100 text-slate-500 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="text-sm leading-relaxed">{children}</div>
            {footer && <div className="mt-6 flex justify-end gap-2.5">{footer}</div>}
          </>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. MoltDrawer (Sheet) — Slide-Over Right Edge Panel
 * ========================================================================== */
export function MoltDrawer({
  skin: skinOverride,
  open,
  onClose,
  title,
  children,
  footer,
}: {
  skin?: MoltSkin;
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const skin = useMoltSkin(skinOverride);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className={cn(
          'w-full max-w-md h-full flex flex-col justify-between overflow-y-auto animate-molt-drawer-in',
          skin === 'naiwa' &&
            'rounded-l-[32px] bg-[#FFFDF8] text-[#4A3510] border-l-2 border-[#ECCB74] shadow-[-16px_0_40px_rgba(140,95,15,0.28)] p-6',
          skin === 'y2k' &&
            'bg-[#090E22] text-[#E2F1FF] border-l-2 border-[#00F0FF] shadow-[-10px_0_30px_rgba(0,240,255,0.3)] p-5',
          skin === 'slop' &&
            'bg-white text-slate-900 border-l border-slate-200 shadow-2xl p-6'
        )}
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-current/10">
            <h3
              className={cn(
                'text-base font-black flex items-center gap-2',
                skin === 'y2k' && 'font-mono text-[#00F0FF] uppercase'
              )}
            >
              {skin === 'naiwa' && (
                <img src="/assets/ui-knob-head.png" alt="" className="w-6 h-6 object-contain" />
              )}
              <span>{title}</span>
            </h3>
            {skin === 'naiwa' ? (
              <NaiwaButtCloseButton size="sm" showTooltip={false} onClose={onClose} className="-my-4" />
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-black/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="py-5 text-sm space-y-4">{children}</div>
        </div>
        {footer && (
          <div className="pt-4 border-t border-current/10 flex justify-end gap-2">{footer}</div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. MoltTooltip — Hover Thought Bubble / Pixel HUD Callout
 * ========================================================================== */
export function MoltTooltip({
  skin: skinOverride,
  content,
  children,
  className,
}: {
  skin?: MoltSkin;
  content: string;
  children: React.ReactNode;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);

  return (
    <span className={cn('relative inline-flex group', className)}>
      {children}
      <span
        role="tooltip"
        className={cn(
          'pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-150',
          'absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 text-xs whitespace-nowrap z-50',
          skin === 'naiwa' &&
            'rounded-full bg-[#4A3510] text-[#FFF8E3] font-bold shadow-[0_6px_14px_rgba(74,53,16,0.28)] group-hover:-translate-y-0.5',
          skin === 'y2k' &&
            'rounded-[2px] bg-[#040714] text-[#CCFF00] font-mono border border-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.45)]',
          skin === 'slop' && 'rounded-md bg-slate-900 text-white font-medium shadow'
        )}
      >
        {content}
      </span>
    </span>
  );
}

/* ============================================================================
 * 4. MoltCommandPalette — Global ⌘K Spotlight Search & Keyboard Action Launcher
 * ========================================================================== */
export interface MoltCommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  onSelect: () => void;
}

export function MoltCommandPalette({
  skin: skinOverride,
  open,
  onOpenChange,
  items,
  placeholder = '搜索全部 178 个组件、一键切换宇宙或直达 6 套样板间...',
}: {
  skin?: MoltSkin;
  open: boolean;
  onOpenChange: (next: boolean) => void;
  items: MoltCommandItem[];
  placeholder?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filtered = q
    ? items.filter(
        (i) =>
          i.label.toLowerCase().includes(q) ||
          i.group.toLowerCase().includes(q) ||
          (i.hint && i.hint.toLowerCase().includes(q))
      )
    : items;

  const groups = Array.from(new Set(filtered.map((i) => i.group)));

  return (
    <div
      onClick={() => onOpenChange(false)}
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] p-4 bg-black/50 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className={cn(
          'w-full max-w-lg overflow-hidden animate-molt-pop',
          skin === 'naiwa' &&
            'rounded-[28px] bg-[#FFFDF8] text-[#4A3510] border-2 border-[#ECCB74] shadow-[0_28px_60px_-10px_rgba(110,75,10,0.4)]',
          skin === 'y2k' &&
            'rounded-[2px] bg-[#080D20] text-[#E2F1FF] border-2 border-[#00F0FF] shadow-[0_0_40px_rgba(0,240,255,0.45)]',
          skin === 'slop' &&
            'rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-2xl'
        )}
      >
        <div
          className={cn(
            'flex items-center gap-2.5 px-4 py-3 border-b border-current/10',
            skin === 'naiwa' && 'bg-[#FFF9E8]'
          )}
        >
          {skin === 'naiwa' ? (
            <img
              src="/assets/ui-awooga-eyes.png"
              alt=""
              className="w-7 h-7 object-contain shrink-0"
            />
          ) : (
            <Search className="w-4 h-4 opacity-60 shrink-0" />
          )}
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (filtered.length === 0) return;
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIdx((i) => (i + 1) % filtered.length);
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
              } else if (e.key === 'Enter') {
                e.preventDefault();
                const target = filtered[activeIdx] ?? filtered[0];
                if (target) {
                  playMoltSfx('pop', skin);
                  target.onSelect();
                  onOpenChange(false);
                  setQuery('');
                }
              }
            }}
            placeholder={placeholder}
            className={cn(
              'w-full bg-transparent text-sm focus:outline-none',
              skin === 'naiwa' && 'font-bold text-[#4A3510] placeholder:text-[#B59A6D]',
              skin === 'y2k' && 'font-mono text-[#CCFF00] placeholder:text-slate-500'
            )}
          />
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-current/10 opacity-70 cursor-pointer"
          >
            ESC
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-3">
          {groups.length === 0 ? (
            <div className="py-8 text-center text-xs opacity-60 flex flex-col items-center gap-2">
              {skin === 'naiwa' && (
                <img src="/assets/naiwa-stare.png" alt="" className="w-12 h-12 object-contain" />
              )}
              <span>没有找到匹配的组件或指令</span>
            </div>
          ) : (
            groups.map((g) => (
              <div key={g}>
                <div className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider opacity-55">
                  {g}
                </div>
                <div className="space-y-0.5">
                  {filtered
                    .filter((i) => i.group === g)
                    .map((it) => {
                      const flatIdx = filtered.findIndex((f) => f.id === it.id);
                      const isSelected = flatIdx === activeIdx;
                      return (
                        <button
                          key={it.id}
                          type="button"
                          onMouseEnter={() => setActiveIdx(flatIdx)}
                          onClick={() => {
                            playMoltSfx('pop', skin);
                            it.onSelect();
                            onOpenChange(false);
                            setQuery('');
                          }}
                          className={cn(
                            'w-full flex items-center justify-between px-3 py-2 text-xs text-left cursor-pointer transition-colors',
                            skin === 'naiwa' &&
                              cn(
                                'rounded-xl font-bold',
                                isSelected ? 'bg-[#FFE688] text-[#4A3208]' : 'hover:bg-[#FFF3C4]'
                              ),
                            skin === 'y2k' &&
                              cn(
                                'font-mono',
                                isSelected
                                  ? 'bg-[#00F0FF] text-black'
                                  : 'hover:bg-[#00F0FF]/20'
                              ),
                            skin === 'slop' &&
                              cn('rounded-lg', isSelected ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-slate-100')
                          )}
                        >
                          <span>{it.label}</span>
                          {it.hint && (
                            <span className="text-[10px] opacity-60 font-mono">{it.hint}</span>
                          )}
                        </button>
                      );
                    })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
