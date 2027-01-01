import React, { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { NaiwaSausageFrame } from './naiwa-frames';
import { playMoltSfx } from './sfx';

export interface MoltInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  skin?: MoltSkin;
  label?: string;
}

export function MoltInput({
  skin: skinOverride,
  label,
  value,
  onChange,
  onFocus,
  onBlur,
  className,
  ...props
}: MoltInputProps) {
  const skin = useMoltSkin(skinOverride);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  if (skin === 'slop') {
    return (
      <div className="w-full">
        {label && <label className="block text-xs font-medium text-slate-600 mb-1.5">{label}</label>}
        <input
          value={value}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          className={cn(
            'w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20',
            className
          )}
          {...props}
        />
      </div>
    );
  }

  if (skin === 'y2k') {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-[#00F0FF] mb-1.5">
            &gt; {label}
          </label>
        )}
        <input
          value={value}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          className={cn(
            'w-full rounded-[2px] bg-[#050814] px-3.5 py-2.5 text-sm font-mono text-[#CCFF00] placeholder:text-[#475569]',
            'border-2 border-t-[#0F172A] border-l-[#0F172A] border-r-[#94A3B8] border-b-[#CBD5E1]',
            'shadow-[inset_0_2px_6px_rgba(0,0,0,0.85)] focus:outline-none focus:border-[#00F0FF] focus:shadow-[0_0_12px_rgba(0,240,255,0.45)]',
            className
          )}
          {...props}
        />
      </div>
    );
  }

  // Authentic 3D Sausage-Body Naiwa Input Frame:
  // Left = 3D Lying Head + Front Toasted Paws, Middle = 3D Golden Belly + Recessed Cream Slot, Right = 3D `×` Butt + Hind Feet!
  const hasVal = typeof value === 'string' && value.length > 0;

  const handleButtClear = () => {
    const el = inputRef.current;
    playMoltSfx('poot', skin);
    if (el) {
      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        'value'
      )?.set;
      nativeInputValueSetter?.call(el, '');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.focus();
    }
  };

  return (
    <div className="w-full">
      {label && (
        <label
          style={{ fontFamily: "'Fredoka', 'PingFang SC', system-ui, sans-serif" }}
          className="block text-xs font-black text-[#4A3510] mb-1 pl-2"
        >
          {label}
        </label>
      )}
      <NaiwaSausageFrame
        size="md"
        focused={focused}
        onButtClick={handleButtClear}
        showClearHint={hasVal}
        buttTitle={hasVal ? '戳奶娃屁股上的 × 清空文字' : '戳一下奶娃屁股聚焦输入'}
      >
        <input
          ref={inputRef}
          value={value}
          onChange={onChange}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          className={cn(
            'w-full h-full bg-transparent text-xs sm:text-sm font-bold text-[#4A3510] placeholder:text-[#B59A6D] focus:outline-none',
            className
          )}
          {...props}
        />
      </NaiwaSausageFrame>
    </div>
  );
}
