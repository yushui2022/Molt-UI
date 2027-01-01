import React from 'react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { playMoltSfx } from './sfx';
import { NaiwaBodyButtonFrame } from './naiwa-frames';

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
              'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer',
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
                'inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer',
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

  // 100% 3D Body-Built Naiwa Tabs: Each tab IS a real 3D Naiwa body (active = golden 3D head+belly+butt, inactive = coal-paw stretched belly!)
  return (
    <div className={cn('inline-flex flex-wrap items-center gap-2 select-none', className)}>
      {tabs.map((t) => {
        const active = activeTab === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              playMoltSfx('pop', skin);
              onTabChange(t.id);
            }}
            className={cn(
              'bg-transparent border-0 p-0 cursor-pointer transition-transform duration-150 focus:outline-none',
              active ? '-translate-y-0.5 scale-[1.03]' : 'opacity-85 hover:opacity-100 hover:-translate-y-0.5'
            )}
          >
            <NaiwaBodyButtonFrame variant={active ? 'primary' : 'secondary'} size="sm">
              {t.icon}
              <span>{t.label}</span>
            </NaiwaBodyButtonFrame>
          </button>
        );
      })}
    </div>
  );
}
