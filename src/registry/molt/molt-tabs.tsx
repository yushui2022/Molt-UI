import React from 'react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';

export interface MoltTabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

export interface MoltTabsProps {
  skin?: MoltSkin;
  tabs: MoltTabItem[];
  activeTab: string;
  onTabChange: (id: string) => void;
  className?: string;
}

export function MoltTabs({
  skin: skinOverride,
  tabs,
  activeTab,
  onTabChange,
  className,
}: MoltTabsProps) {
  const skin = useMoltSkin(skinOverride);

  if (skin === 'slop') {
    return (
      <div className={cn('inline-flex rounded-lg bg-slate-100 p-1 gap-1', className)}>
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onTabChange(t.id)}
            className={cn(
              'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-medium transition-all',
              activeTab === t.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            )}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>
    );
  }

  if (skin === 'y2k') {
    return (
      <div className={cn('inline-flex flex-wrap gap-1.5 p-1 bg-[#070B1C] border border-[#283566] rounded-[2px]', className)}>
        {tabs.map((t) => {
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onTabChange(t.id)}
              style={{ fontFamily: "'Silkscreen', 'JetBrains Mono', monospace" }}
              className={cn(
                'inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-all',
                active
                  ? 'bg-gradient-to-r from-[#00F0FF] to-[#FF2A85] text-[#050816] border border-white shadow-[0_0_12px_rgba(0,240,255,0.6)]'
                  : 'bg-[#111836] text-[#94A3B8] border border-[#2A3768] hover:text-white hover:border-[#00F0FF]/60'
              )}
            >
              {t.icon}
              {t.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-[#FAF0D7] border border-[#ECD39B] shadow-[inset_0_2px_4px_rgba(175,125,35,0.10)]',
        className
      )}
    >
      {tabs.map((t) => {
        const active = activeTab === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onTabChange(t.id)}
            style={{ fontFamily: "'Fredoka', 'PingFang SC', system-ui, sans-serif" }}
            className={cn(
              'inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer',
              active
                ? 'bg-gradient-to-b from-[#FFE57F] via-[#FFC928] to-[#FFA800] text-[#4A3208] shadow-[0_2px_8px_rgba(240,160,10,0.35),inset_0_1.5px_1px_rgba(255,255,255,0.85)]'
                : 'text-[#856638] hover:text-[#4A3510] hover:bg-white/55'
            )}
          >
            {t.icon}
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
