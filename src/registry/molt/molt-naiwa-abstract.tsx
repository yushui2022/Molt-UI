import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { playMoltSfx } from './sfx';

/* ============================================================================
 * 1. NaiwaButtCloseButton — 3D 软胶真实渲染「奶娃回头看 × 屁股关闭按钮」
 * Sprite: /assets/ui-butt-close.png
 * ========================================================================== */
export function NaiwaButtCloseButton({
  skin: skinOverride,
  size = 'md',
  onClose,
  showTooltip = true,
  className,
}: {
  skin?: MoltSkin;
  size?: 'sm' | 'md' | 'lg';
  onClose?: () => void;
  showTooltip?: boolean;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const dim = {
    sm: 'w-11 h-[74px]',
    md: 'w-16 h-28',
    lg: 'w-24 h-40',
  }[size];

  if (skin === 'slop') {
    return (
      <button
        type="button"
        onClick={onClose}
        className={cn(
          'inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200 cursor-pointer',
          className
        )}
      >
        ✕
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-label="Close"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onClick={() => {
        playMoltSfx('poot', skin);
        onClose?.();
      }}
      className={cn(
        'group relative inline-flex items-center justify-center select-none cursor-pointer focus:outline-none',
        dim,
        className
      )}
    >
      {showTooltip && hovered && (
        <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#3D2912] text-[#FFF6D6] text-[10px] font-black whitespace-nowrap shadow-lg z-40 animate-molt-pop">
          {pressed ? '噗！！关掉啦！' : '盯—— 非要戳我屁股上的 × 关掉是吧？'}
        </span>
      )}

      {/* Outer wrapper handles hover wiggle; inner wrapper handles press squash (zero CSS transform collision!) */}
      <span
        className={cn(
          'w-full h-full flex items-center justify-center',
          hovered && !pressed && 'animate-molt-wiggle'
        )}
      >
        <img
          src="/assets/ui-butt-close.png"
          alt="Naiwa Look-Back Butt Close Button"
          className={cn(
            'w-full h-full object-contain drop-shadow-[0_8px_14px_rgba(150,100,15,0.32)] pointer-events-none transition-transform duration-150 ease-out',
            hovered && !pressed && 'scale-105',
            pressed && 'scale-x-[1.18] scale-y-[0.82] translate-y-1'
          )}
        />
      </span>

      {/* Target highlight pulse right over the 3D plush `×` mark on hover */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute right-[13%] top-[53%] w-5 h-5 rounded-full border-2 border-[#D9381E] transition-all duration-200',
          hovered ? 'opacity-90 scale-110 bg-[#FF4D4F]/20 animate-ping' : 'opacity-0 scale-75'
        )}
      />
    </button>
  );
}

/* ============================================================================
 * 2. NaiwaJawDropSelect — 3D 软胶真实渲染「上下颚咬合 / 下巴脱臼吐菜单下拉框」
 * Sprites: /assets/ui-jaw-top.png + /assets/ui-jaw-bottom.png
 * ========================================================================== */
export interface NaiwaJawOption {
  value: string;
  label: string;
  sub?: string;
}

export function NaiwaJawDropSelect({
  skin: skinOverride,
  label,
  options,
  value,
  onChange,
  className,
}: {
  skin?: MoltSkin;
  label?: string;
  options: NaiwaJawOption[];
  value: string;
  onChange: (next: string) => void;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  return (
    <div
      ref={ref}
      className={cn('relative w-full max-w-sm select-none', open && 'z-40', className)}
    >
      {label && <label className="block text-xs font-black mb-1.5 text-[#4A3510]">{label}</label>}

      {/* TRIGGER: 3D Upper Jaw + Selected Pill Strip + (When closed: 3D Lower Jaw snapped right underneath!) */}
      <button
        type="button"
        onClick={() => {
          playMoltSfx('jaw', skin);
          setOpen((o) => !o);
        }}
        className="w-full flex flex-col items-stretch text-left cursor-pointer focus:outline-none group"
      >
        <img
          src="/assets/ui-jaw-top.png"
          alt="Upper Jaw"
          className="w-full h-auto block pointer-events-none drop-shadow-[0_-4px_10px_rgba(180,120,15,0.15)] transition-transform duration-200 group-hover:-translate-y-0.5"
        />

        {/* Current Selected Value Strip inside the bite seam (overlapped by 2px to eliminate subpixel seams!) */}
        <div className="-mt-[2px] -mb-[2px] relative z-10 mx-[0.6%] px-[8.2%] py-1.5 bg-gradient-to-r from-[#EA9F1C] via-[#3F1317] to-[#E69A18] flex items-center justify-between">
          <div className="w-full px-3.5 py-1.5 rounded-full bg-[#FFFDF8] text-[#4A3208] flex items-center justify-between gap-2 shadow-sm">
            <span className="text-xs font-black truncate">
              {open ? '啊—— 下巴掉到底了，快选一项：' : selected?.label}
            </span>
            <span className="shrink-0 text-[10px] font-black px-2 py-0.5 rounded-full bg-[#FFE484] text-[#5C3D08]">
              {open ? '合上 ▲' : '掰开嘴 ▼'}
            </span>
          </div>
        </div>

        {!open && (
          <img
            src="/assets/ui-jaw-bottom.png"
            alt="Closed Lower Jaw"
            className="w-full h-auto block pointer-events-none drop-shadow-[0_10px_18px_rgba(165,110,10,0.28)] transition-transform duration-200 group-hover:translate-y-0.5"
          />
        )}
      </button>

      {/* WHEN OPEN: Throat Options Tunnel + Dislocated 3D Lower Jaw dropped all the way to the bottom! */}
      {open && (
        <div className="absolute left-0 right-0 top-full z-50 origin-top animate-molt-pop">
          <div
            style={{
              background:
                'linear-gradient(90deg, #E89E1B 0%, #F4B934 7.8%, #3E1216 8.2%, #4B171C 50%, #3E1216 91.8%, #F4B934 92.2%, #E59816 100%)',
            }}
            className="-mt-[2px] -mb-[2px] relative z-10 mx-[0.6%] px-[9.5%] py-2.5 space-y-2 shadow-2xl"
          >
            {options.map((opt) => {
              const active = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    playMoltSfx('splat', skin);
                    setOpen(false);
                  }}
                  className={cn(
                    'w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-2xl text-left cursor-pointer transition-all duration-150',
                    active
                      ? 'bg-gradient-to-r from-[#FFE57F] to-[#FFC629] text-[#4A3208] font-black scale-[1.01] shadow-md'
                      : 'bg-[#FFFDF7] text-[#4A3510] font-bold hover:bg-[#FFE89C]'
                  )}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-black truncate">{opt.label}</div>
                    {opt.sub && <div className="text-[10px] opacity-75 truncate">{opt.sub}</div>}
                  </div>
                  <span className="shrink-0 text-[10px] font-black px-2 py-0.5 rounded-full bg-black/10">
                    {active ? '含在嘴里' : '吞下'}
                  </span>
                </button>
              );
            })}
          </div>

          <img
            src="/assets/ui-jaw-bottom.png"
            alt="Dislocated Lower Jaw"
            className="w-full h-auto block pointer-events-none drop-shadow-[0_18px_28px_rgba(70,20,15,0.45)]"
          />
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 3. NaiwaStretchMouthInput — 3D 软胶真实渲染「双手硬扯嘴角塞字胶囊输入框」
 * Sprite: /assets/ui-mouth-input.png (680x242; inner cream slot: left 21%, right 21%, top 43%, bottom 21%)
 * ========================================================================== */
export function NaiwaStretchMouthInput({
  value,
  onChange,
  placeholder = '往被扯开的大嘴里塞字...',
  className,
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  className?: string;
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div
      className={cn(
        'relative w-full max-w-lg select-none transition-transform duration-200 ease-out',
        focused && 'scale-[1.015]',
        className
      )}
    >
      <img
        src="/assets/ui-mouth-input.png"
        alt="3D Stretched Mouth Input Frame"
        className="w-full h-auto block pointer-events-none drop-shadow-[0_12px_22px_rgba(175,115,15,0.28)]"
      />

      <div className="absolute left-[21%] right-[21%] top-[43%] bottom-[21%] flex items-center gap-1.5 px-2">
        <input
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full h-full bg-transparent text-xs sm:text-sm font-black text-[#4A2511] placeholder:text-[#B89B7E] focus:outline-none"
        />
        {value && (
          <button
            type="button"
            onClick={() => {
              playMoltSfx('spit');
              onChange('');
            }}
            className="shrink-0 px-2.5 py-1 rounded-full bg-[#E04F4F] text-white text-[10px] font-black hover:bg-[#C43838] active:scale-95 transition-transform cursor-pointer shadow-sm"
            title="把塞进嘴里的字吐出来"
          >
            呸！
          </button>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. NaiwaPancakeButton — 3D 双帧真实渲染「四肢外摊趴地 ↔ 液压机拍扁麻薯肉饼按钮」
 * Fixed aspect-[560/267] stage + pre-mounted dual frames => 0px layout shift & 0ms flicker!
 * Sprites: /assets/ui-pancake-idle.png (560x267) <-> /assets/ui-pancake-splat.png (580x195)
 * ========================================================================== */
export function NaiwaPancakeButton({
  children = '踩扁我试试',
  onClick,
  className,
}: {
  children?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  const [squashed, setSquashed] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const trigger = () => {
    playMoltSfx('splat');
    setSquashed(true);
    onClick?.();
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setSquashed(false), 460);
  };

  return (
    <button
      type="button"
      onPointerDown={() => setSquashed(true)}
      onPointerLeave={() => {
        if (!timerRef.current) setSquashed(false);
      }}
      onClick={trigger}
      className={cn(
        'group relative inline-flex items-end justify-center w-64 sm:w-72 aspect-[560/267] cursor-pointer select-none focus:outline-none',
        className
      )}
    >
      {/* Frame A: Idle Sprawled Naiwa (pre-mounted, smooth spring transition) */}
      <img
        src="/assets/ui-pancake-idle.png"
        alt="3D Idle Sprawled Naiwa"
        className={cn(
          'pointer-events-none absolute inset-x-0 bottom-0 w-full h-full object-contain object-bottom drop-shadow-[0_10px_18px_rgba(165,110,15,0.28)] transition-all duration-150 ease-out',
          squashed
            ? 'opacity-0 scale-x-[1.08] scale-y-[0.72] translate-y-2'
            : 'opacity-100 scale-100 group-hover:-translate-y-1'
        )}
      />

      {/* Frame B: Hydraulic Squashed Mochi Pancake Naiwa (pre-mounted, grounded on bottom plane!) */}
      <img
        src="/assets/ui-pancake-splat.png"
        alt="3D Squashed Pancake Naiwa"
        className={cn(
          'pointer-events-none absolute inset-x-0 bottom-0 w-full h-[76%] object-contain object-bottom drop-shadow-[0_6px_12px_rgba(165,110,15,0.3)] transition-all duration-150 ease-out',
          squashed
            ? 'opacity-100 scale-x-[1.04] scale-y-100 translate-y-0.5'
            : 'opacity-0 scale-x-[0.94] scale-y-[1.15] -translate-y-1'
        )}
      />

      {/* Embossed text pill overlaid on the smooth golden back of the 3D Naiwa */}
      <span
        className={cn(
          'pointer-events-none absolute left-[34%] right-[14%] flex items-center justify-center px-3 py-1 rounded-full text-xs font-black transition-all duration-150',
          squashed
            ? 'bottom-[24%] bg-[#FFFDF8]/95 text-[#B91C1C] scale-x-105 shadow-sm'
            : 'bottom-[40%] bg-[#FFFDF8]/90 text-[#4A3208] shadow-sm group-hover:bg-white group-hover:-translate-y-1'
        )}
      >
        {squashed ? '噗叽！！压成饼了' : children}
      </span>
    </button>
  );
}

/* ============================================================================
 * 5. NaiwaLongNeckSlider — 3D 真实褶皱长脖子「拉面条无限生拉硬扯滑块」
 * - Left Anchor: Headless 3D walking Naiwa body (/assets/ui-centipede-seg.png) so ONLY ONE head exists!
 * - Stretchy Neck: True 9-slice sampling of ui-neck-head.png's leftmost uniform 3D clay column
 *   (backgroundSize: 4000% 100%) => subpixel-identical height, alpha edge, highlight & shadow!
 * - Right Thumb: /assets/ui-neck-head.png (exact 560:195 aspect w-[184px] h-16), outer wrapper handles
 *   -translate-y-1/2 while inner wrapper handles >80% panic tremor => ZERO vertical drop & ZERO right clipping!
 * ========================================================================== */
export function NaiwaLongNeckSlider({
  value,
  onChange,
  label = '往右死拽 3D 奶娃脑袋（真实皮肤拉扯褶皱）',
  className,
}: {
  value: number; // 0..100
  onChange: (next: number) => void;
  label?: string;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const t = clamped / 100;

  return (
    <div className={cn('w-full select-none space-y-2', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-black text-[#4A3510]">
        <span>{label}</span>
        <span
          className={cn(
            'px-2.5 py-0.5 rounded-full transition-colors',
            clamped > 80 ? 'bg-[#FFE4E1] text-[#B91C1C]' : 'bg-[#FFF0B8] text-[#6E4B0E]'
          )}
        >
          脖子拉长率 {clamped}% {clamped > 80 ? '（快扯断啦！眼珠要飞出来了！）' : ''}
        </span>
      </div>

      <div className="relative h-20 flex items-center">
        {/* Background groove track */}
        <div className="absolute left-9 right-3 h-3.5 rounded-full bg-[#F3E2B8] border border-[#E7CE92] shadow-inner" />

        {/* Left-only clip stage starting at x=28px (deep inside the left headless torso!)
            clipPath inset(-24px -28px -24px 0px) clips ONLY left < 0 while giving 24px breathing room on top/bottom/right! */}
        <div
          style={{ clipPath: 'inset(-24px -28px -24px 0px)' }}
          className="relative flex-1 h-16 ml-7 mr-1 z-10"
        >
          {/* Outer vertical-centering wrapper (-translate-y-1/2 NEVER touched by keyframe animations!) */}
          <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-16">
            {/* Inner panic tremor wrapper when stretched past 80% */}
            <div
              className={cn(
                'relative w-full h-full origin-left',
                clamped > 80 && 'animate-molt-neck-tremor'
              )}
            >
              {/* True 9-slice 3D Soft-Clay Neck Cylinder stretched from x=0 into 22px feathered overlap with head sprite */}
              <div
                style={{
                  width: `max(0px, calc(84px + (100% - 84px) * ${t} - 162px))`,
                  backgroundImage: 'url(/assets/ui-neck-head.png)',
                  backgroundSize: '4500% 100%',
                  backgroundPosition: 'left center',
                  backgroundRepeat: 'no-repeat',
                }}
                className="absolute left-0 top-0 h-16"
              />

              {/* 3D Creased Rubber Neck + Screaming Head (feathered left 20px => 0.0px seam!) */}
              <img
                src="/assets/ui-neck-head.png"
                alt="3D Pulled Screaming Naiwa Head"
                style={{
                  left: `calc(84px + (100% - 84px) * ${t} - 184px)`,
                  WebkitMaskImage:
                    clamped > 12
                      ? 'linear-gradient(to right, transparent 0px, black 20px)'
                      : undefined,
                  maskImage:
                    clamped > 12
                      ? 'linear-gradient(to right, transparent 0px, black 20px)'
                      : undefined,
                }}
                className="absolute top-0 w-[184px] h-16 max-w-none block select-none drop-shadow-[0_6px_10px_rgba(160,105,10,0.24)]"
              />
            </div>
          </div>
        </div>

        {/* Left Fixed Anchor: Headless 3D Walking Naiwa Body braced on the left! */}
        <img
          src="/assets/ui-centipede-seg.png"
          alt="Planted Naiwa Body Anchor"
          className="pointer-events-none absolute left-0 top-1/2 -translate-y-[38%] w-14 h-14 object-contain z-20 drop-shadow-[0_6px_10px_rgba(150,100,15,0.28)]"
        />

        {/* Zero-lag Accessible Range Input Overlay */}
        <input
          type="range"
          min={0}
          max={100}
          value={clamped}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={label}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30 m-0"
        />
      </div>
    </div>
  );
}

/* ============================================================================
 * 6. NaiwaSplitLegsSwitch — 3D 真实渲染「背对亮 × 屁股 ↔ 180° 狂野一字马劈叉开关」
 * Dual pre-mounted sprites => smooth cross-fade & spring slide with zero mount flicker!
 * Sprites: /assets/ui-butt-close.png (OFF) <-> /assets/ui-split-switch.png (ON)
 * ========================================================================== */
export function NaiwaSplitLegsSwitch({
  checked,
  onCheckedChange,
  label = '3D 一字马大劈叉开关',
  className,
}: {
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => {
        playMoltSfx(checked ? 'poot' : 'split');
        onCheckedChange(!checked);
      }}
      className={cn(
        'group inline-flex items-center gap-3.5 p-2 pr-4 rounded-full cursor-pointer select-none transition-all duration-200 border text-left',
        checked
          ? 'bg-gradient-to-r from-[#E6F8EE] to-[#FFF6D8] border-[#82CFA8] shadow-[0_10px_24px_-6px_rgba(75,175,125,0.28)]'
          : 'bg-[#FFFDF8] border-[#EAD096] shadow-sm hover:bg-[#FFF8E4]',
        className
      )}
    >
      <div
        className={cn(
          'relative h-16 w-28 rounded-full flex items-center justify-center overflow-visible transition-colors duration-200 shrink-0',
          checked ? 'bg-[#D2F2E0]/75' : 'bg-[#F6E8C6]/85'
        )}
      >
        {/* OFF Frame: Turned-back Butt Naiwa on left side of pill */}
        <img
          src="/assets/ui-butt-close.png"
          alt="3D Turned Back Butt Naiwa"
          className={cn(
            'pointer-events-none absolute left-3 -top-2 w-12 h-20 object-contain drop-shadow-[0_6px_10px_rgba(155,105,15,0.28)] transition-all duration-200 ease-out',
            checked ? 'opacity-0 scale-75 translate-x-6' : 'opacity-100 scale-100 translate-x-0'
          )}
        />

        {/* ON Frame: 180-Degree Full Split Laughing Naiwa spanning the whole pill */}
        <span
          className={cn(
            'pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-200 ease-out',
            checked ? 'opacity-100 scale-100' : 'opacity-0 scale-75 -translate-x-4'
          )}
        >
          <img
            src="/assets/ui-split-switch.png"
            alt="3D 180-Degree Leg Split Naiwa"
            className={cn(
              'w-28 h-20 object-contain -mt-2 drop-shadow-[0_6px_12px_rgba(155,105,15,0.3)]',
              checked && 'animate-molt-wiggle'
            )}
          />
        </span>
      </div>

      <div>
        <div className="text-xs font-black text-[#4A3510]">{label}</div>
        <div className="text-[11px] font-bold text-[#8C6D3F] mt-0.5">
          {checked ? 'ON · 180° 死鱼眼一字马劈叉撑满！' : 'OFF · 背对亮 × 屁股装死中'}
        </div>
      </div>
    </button>
  );
}

/* ============================================================================
 * 7. NaiwaLongArmDropdown — 3D 真实渲染「两米细长畸变手臂端着菜单板下拉菜单」
 * Sprite: /assets/ui-longarm-frame.png (blank 3D cream menu card at left 5%, right 5%, top 64%, bottom 3%)
 * ========================================================================== */
export function NaiwaLongArmDropdown({
  buttonLabel = '点开召唤 3D 两米细长手臂菜单',
  items,
  className,
}: {
  buttonLabel?: string;
  items: { id: string; label: string; onClick?: () => void }[];
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  return (
    <div
      ref={ref}
      className={cn('relative inline-flex flex-col items-center', open && 'z-40', className)}
    >
      <button
        type="button"
        onClick={() => {
          playMoltSfx('jaw');
          setOpen((o) => !o);
        }}
        className="inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-full bg-gradient-to-b from-[#FFE680] via-[#FFC928] to-[#F2A30B] text-[#4A3208] text-xs font-black border border-[#F5BD28] shadow-[0_4px_0_0_#D98600] cursor-pointer hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
      >
        <img src="/assets/ui-mutant-threeeye.png" alt="3-Eye Icon" className="w-7 h-7 object-contain" />
        <span>{buttonLabel}</span>
        <span className={cn('text-[10px] transition-transform duration-200', open && 'rotate-180')}>
          ▼
        </span>
      </button>

      {open && (
        <div className="absolute top-full mt-1 left-1/2 -translate-x-1/2 w-72 z-50 select-none">
          <div className="relative w-full origin-top animate-molt-pop">
            <img
              src="/assets/ui-longarm-frame.png"
              alt="3D Long-Arm Menu Holder"
              className="w-full h-auto block pointer-events-none drop-shadow-[0_22px_36px_rgba(120,80,10,0.38)]"
            />

            <div className="absolute left-[8%] right-[8%] top-[65.5%] bottom-[4.5%] flex flex-col justify-center gap-1 overflow-y-auto px-1">
              {items.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => {
                    playMoltSfx('splat');
                    it.onClick?.();
                    setOpen(false);
                  }}
                  className="w-full px-3 py-1.5 rounded-xl text-left text-xs font-black text-[#4A3510] hover:bg-[#FFE680] active:scale-[0.98] cursor-pointer transition-all truncate"
                >
                  {it.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 8. NaiwaBiteChainTabs — 3D 精灵串联「首尾追咬屁股分段胶囊栏」
 * ========================================================================== */
export function NaiwaBiteChainTabs({
  tabs,
  activeId,
  onChange,
  className,
}: {
  tabs: { id: string; label: string }[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
}) {
  return (
    <div className={cn('inline-flex flex-wrap items-center', className)}>
      {tabs.map((t, idx) => {
        const active = t.id === activeId;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              playMoltSfx('splat');
              onChange(t.id);
            }}
            style={{ zIndex: active ? 40 : tabs.length - idx }}
            className={cn(
              'relative inline-flex items-center gap-1.5 pl-2 pr-4 py-1.5 text-xs font-black cursor-pointer select-none transition-all duration-150 rounded-full border',
              idx > 0 && '-ml-3 pl-4',
              active
                ? 'bg-gradient-to-b from-[#FFE680] via-[#FFC928] to-[#F59E0B] text-[#4A3208] border-[#E08E00] -translate-y-1 shadow-[0_8px_16px_rgba(235,150,10,0.38)]'
                : 'bg-[#FFFDF6] text-[#6E5023] border-[#E5C67E] hover:bg-[#FFF3C4]'
            )}
          >
            <img
              src={active ? '/assets/naiwa-chaos.png' : '/assets/ui-butt-close.png'}
              alt=""
              className="w-6 h-7 object-contain shrink-0"
            />
            <span>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 9. NaiwaMutantCapsules — 3D 真实渲染「双头连体胶囊 · 三眼畸变胶囊 · 扭屁股逃跑胶囊」
 * Sprites: /assets/ui-mutant-twohead.png + /assets/ui-mutant-threeeye.png + /assets/ui-butt-close.png
 * ========================================================================== */
export function NaiwaMutantCapsules({ className }: { className?: string }) {
  const [dodgeX, setDodgeX] = useState(0);
  const [dodgeCount, setDodgeCount] = useState(0);

  const runAway = () => {
    const offsets = [-36, 40, -24, 32, 0];
    setDodgeX(offsets[(dodgeCount + 1) % offsets.length]);
    setDodgeCount((c) => c + 1);
    playMoltSfx('split');
  };

  return (
    <div className={cn('flex flex-wrap items-center gap-4', className)}>
      <div className="relative inline-flex items-center justify-center w-56 select-none group cursor-pointer hover:scale-105 active:scale-95 transition-transform duration-150">
        <img
          src="/assets/ui-mutant-twohead.png"
          alt="3D Two-Headed Conjoined Naiwa Capsule"
          className="w-full h-auto block drop-shadow-[0_8px_14px_rgba(165,110,15,0.28)]"
        />
        <span className="pointer-events-none absolute px-2.5 py-0.5 rounded-full bg-white/90 text-[10px] font-black text-[#4A3208] shadow-sm">
          双头连体胶囊
        </span>
      </div>

      <div className="inline-flex items-center gap-2 pl-1.5 pr-4 py-1 rounded-full bg-gradient-to-b from-[#FFE680] to-[#F5A800] text-[#4A3208] border border-[#E59E0B] shadow-[0_3.5px_0_0_#D98600] select-none">
        <img
          src="/assets/ui-mutant-threeeye.png"
          alt="3D Three-Eyed Naiwa"
          className="w-9 h-9 object-contain drop-shadow-sm"
        />
        <span className="text-xs font-black">AI 三眼畸变胶囊</span>
      </div>

      <button
        type="button"
        style={{ transform: `translateX(${dodgeX}px)` }}
        onMouseEnter={runAway}
        onClick={runAway}
        className="inline-flex items-center gap-1.5 pl-1.5 pr-4 py-1 rounded-full bg-[#FFFDF8] border-2 border-[#ECCB74] shadow-md cursor-pointer transition-transform duration-200 ease-out select-none"
      >
        <img
          src="/assets/ui-butt-close.png"
          alt="Running Butt Naiwa"
          className="w-7 h-10 object-contain"
        />
        <span className="text-xs font-black text-[#4A3510]">
          {dodgeCount === 0 ? '扭屁股逃跑胶囊（抓我）' : `扭头溜了 ×${dodgeCount} 次！`}
        </span>
      </button>
    </div>
  );
}

/* ============================================================================
 * 10. NaiwaCursedModal — 右上角原生搭载 3D 真实渲染「回头看 × 屁股关闭按钮」的抽象弹窗
 * ========================================================================== */
export function NaiwaCursedModal({
  open,
  onClose,
  title = '来自奶娃宇宙的 3D 软胶弹窗',
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}) {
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-[36px] bg-gradient-to-b from-[#FFFDF9] to-[#FFF4D2] text-[#4A3510] border-2 border-[#ECCB74] shadow-[0_28px_64px_rgba(90,60,5,0.45)] p-6 pt-8 animate-molt-pop"
      >
        <div className="absolute -top-12 -right-3 z-30">
          <NaiwaButtCloseButton size="md" onClose={onClose} />
        </div>

        <h3
          style={{ fontFamily: "'Fredoka', 'PingFang SC', sans-serif" }}
          className="text-lg font-black pr-14"
        >
          {title}
        </h3>
        <div className="mt-3 text-xs sm:text-sm leading-relaxed space-y-3">{children}</div>
      </div>
    </div>
  );
}
