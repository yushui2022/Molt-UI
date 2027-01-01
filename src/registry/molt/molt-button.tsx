import React from 'react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { MoltEyes } from './molt-eyes';
import { Naiwa3DToken } from './molt-naiwa-primitives';

export interface MoltButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  skin?: MoltSkin;
  variant?: 'primary' | 'secondary' | 'accent' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  withEyes?: boolean;
}

export function MoltButton({
  skin: skinOverride,
  variant = 'primary',
  size = 'md',
  withEyes = false,
  className,
  children,
  ...props
}: MoltButtonProps) {
  const skin = useMoltSkin(skinOverride);

  const sizeStyles = {
    sm: 'px-4 py-1.5 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-7 py-3.5 text-base gap-2.5',
  }[size];

  if (skin === 'slop') {
    const slopVariants = {
      primary: 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:opacity-95 shadow-sm',
      secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50',
      accent: 'bg-indigo-50 text-indigo-600 border border-indigo-100 hover:bg-indigo-100',
      danger: 'bg-red-500 text-white hover:bg-red-600',
    }[variant];

    return (
      <button
        className={cn(
          'inline-flex items-center justify-center rounded-lg font-medium transition-all active:scale-[0.99] disabled:opacity-50',
          sizeStyles,
          slopVariants,
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }

  if (skin === 'y2k') {
    const y2kVariants = {
      primary:
        'rounded-full text-[#03101C] font-extrabold tracking-wider uppercase border border-white/80 ' +
        'bg-gradient-to-b from-[#9BF8FF] via-[#00E5FF] to-[#0088FF] ' +
        'shadow-[0_0_18px_rgba(0,240,255,0.65),inset_0_-3px_6px_rgba(0,30,90,0.45)] ' +
        'hover:shadow-[0_0_26px_rgba(0,240,255,0.95),0_0_12px_rgba(255,42,133,0.6)] hover:-translate-y-0.5 active:translate-y-0.5',
      secondary:
        'rounded-[2px] text-[#0D1326] font-bold tracking-wider uppercase ' +
        'bg-gradient-to-b from-[#FFFFFF] via-[#D5DFEC] to-[#98A6BD] ' +
        'border-t-2 border-l-2 border-r-2 border-b-2 border-t-white border-l-white border-r-[#475569] border-b-[#1E293B] ' +
        'shadow-[0_3px_10px_rgba(0,0,0,0.35)] hover:brightness-105 active:border-t-[#334155] active:border-l-[#334155] active:border-r-white active:border-b-white',
      accent:
        'rounded-full text-white font-extrabold tracking-wider uppercase border border-pink-200/80 ' +
        'bg-gradient-to-b from-[#FF9CEE] via-[#FF2A85] to-[#9B00E8] ' +
        'shadow-[0_0_18px_rgba(255,42,133,0.7),inset_0_-3px_6px_rgba(65,0,70,0.55)] ' +
        'hover:shadow-[0_0_28px_rgba(255,42,133,0.95)] hover:-translate-y-0.5 active:translate-y-0.5',
      danger:
        'rounded-full text-white font-extrabold tracking-wider uppercase border border-red-200/80 ' +
        'bg-gradient-to-b from-[#FFB4A2] via-[#FF2E00] to-[#990000] ' +
        'shadow-[0_0_16px_rgba(255,46,0,0.7)] hover:brightness-110 active:translate-y-0.5',
    }[variant];

    const isAquaPill = variant !== 'secondary';

    return (
      <button
        style={{ fontFamily: "'Orbitron', 'JetBrains Mono', sans-serif" }}
        className={cn(
          'relative inline-flex items-center justify-center overflow-hidden select-none transition-all duration-150 disabled:opacity-50',
          sizeStyles,
          y2kVariants,
          className
        )}
        {...props}
      >
        {isAquaPill && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2.5 top-[2px] h-[44%] rounded-full bg-gradient-to-b from-white/90 via-white/45 to-transparent"
          />
        )}
        {withEyes && <MoltEyes skin="y2k" size="sm" />}
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </button>
    );
  }

  // Authentic Naiwa 3D Duang-Duang Soft Clay Pill Button (ZERO harsh black borders!)
  const naiwaVariants = {
    // Egg-yolk golden 3D plush gradient + warm amber 3D cushion shadow + caramel brown text
    primary:
      'text-[#4A3208] bg-gradient-to-b from-[#FFE57F] via-[#FFC928] to-[#FFA800] ' +
      'border border-[#FFD966]/90 ' +
      'shadow-[0_4px_0_0_#E08900,0_10px_20px_-4px_rgba(245,158,11,0.38),inset_0_2px_2px_rgba(255,255,255,0.85)] ' +
      'hover:brightness-[1.03] hover:-translate-y-[1.5px] hover:shadow-[0_5.5px_0_0_#E08900,0_14px_24px_-4px_rgba(245,158,11,0.45),inset_0_2px_2px_rgba(255,255,255,0.9)] ' +
      'active:translate-y-[3px] active:scale-x-[1.04] active:scale-y-[0.94] active:shadow-[0_1px_0_0_#E08900,inset_0_2px_4px_rgba(180,100,0,0.2)]',
    // Milky Cream Belly button (#FFF8E7)
    secondary:
      'text-[#5C4018] bg-gradient-to-b from-[#FFFFFF] via-[#FFF9EB] to-[#F7E8C8] ' +
      'border border-[#EAD3A3] ' +
      'shadow-[0_4px_0_0_#DEC089,0_8px_16px_-4px_rgba(180,135,60,0.18),inset_0_2px_1px_#FFFFFF] ' +
      'hover:bg-[#FFFDF7] hover:-translate-y-[1px] ' +
      'active:translate-y-[3px] active:scale-x-[1.03] active:scale-y-[0.95] active:shadow-[0_1px_0_0_#DEC089]',
    // Sage-Jade Emerald Eye accent (#5BB98C -> #39966B)
    accent:
      'text-white bg-gradient-to-b from-[#7CD4A6] via-[#4FB383] to-[#348F64] ' +
      'border border-[#9AE6BE]/70 ' +
      'shadow-[0_4px_0_0_#256E4B,0_10px_18px_-4px_rgba(52,143,100,0.35),inset_0_2px_2px_rgba(255,255,255,0.55)] ' +
      'hover:brightness-105 hover:-translate-y-[1px] ' +
      'active:translate-y-[3px] active:scale-x-[1.03] active:scale-y-[0.95] active:shadow-[0_1px_0_0_#256E4B]',
    // Rosy Blush Coral (Naiwa cheek blush!)
    danger:
      'text-white bg-gradient-to-b from-[#FF9E9E] via-[#FF6E6E] to-[#E54848] ' +
      'border border-[#FFBDBD]/70 ' +
      'shadow-[0_4px_0_0_#BA2F2F,0_10px_18px_-4px_rgba(229,72,72,0.32),inset_0_2px_2px_rgba(255,255,255,0.55)] ' +
      'hover:brightness-105 active:translate-y-[3px] active:shadow-[0_1px_0_0_#BA2F2F]',
  }[variant];

  return (
    <button
      style={{ fontFamily: "'Fredoka', 'PingFang SC', system-ui, sans-serif" }}
      className={cn(
        'relative inline-flex items-center justify-center select-none font-bold rounded-full',
        'transition-all duration-150 ease-out disabled:opacity-50 cursor-pointer',
        sizeStyles,
        naiwaVariants,
        className
      )}
      {...props}
    >
      {withEyes && <Naiwa3DToken size="sm" mood="laugh" className="-ml-1" />}
      <span className="pointer-events-none absolute inset-x-3 top-[2px] h-[32%] rounded-full bg-gradient-to-b from-white/55 to-transparent" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
