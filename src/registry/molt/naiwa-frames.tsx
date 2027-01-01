import React from 'react';
import { cn } from '@/lib/utils';

/* ============================================================================
 * 1. NaiwaSausageFrame — 3D 横躺腊肠奶娃身体单行框
 *    Left Cap:  /assets/ui-input-cap-left.png  (260x250, right cylinder y = 16.4%..77.6%)
 *    Mid Tile:  /assets/ui-input-body-tile.png (64x250,  exact interpolated cylinder cross-section!)
 *    Right Cap: /assets/ui-input-cap-right.png (320x250, left cylinder y = 16.4%..77.6%, with `×` butt!)
 * ========================================================================== */
export function NaiwaSausageFrame({
  size = 'md',
  focused = false,
  onButtClick,
  buttTitle,
  showClearHint = false,
  className,
  innerClassName,
  children,
}: {
  size?: 'sm' | 'md';
  focused?: boolean;
  onButtClick?: () => void;
  buttTitle?: string;
  showClearHint?: boolean;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}) {
  const barH = size === 'sm' ? 'h-12' : 'h-14';
  const slotBounds =
    size === 'sm'
      ? 'top-[25%] bottom-[29%] px-2.5'
      : 'top-[25%] bottom-[29%] px-3';

  return (
    <div
      className={cn(
        'group/sausage relative flex items-center w-full select-none transition-transform duration-150',
        focused && 'scale-[1.01]',
        className
      )}
    >
      {/* Left 3D Lying Bald Deadpan Naiwa Head + Coal-Mining Front Paws */}
      <img
        src="/assets/ui-input-cap-left.png?v=naiwa2"
        alt=""
        aria-hidden="true"
        className={cn(
          'w-auto shrink-0 block pointer-events-none drop-shadow-[0_6px_10px_rgba(165,105,10,0.24)] z-10',
          barH
        )}
      />

      {/* Seamless 3D Golden Soft-Clay Cylinder Body + Recessed Milky-Cream Belly Slot */}
      <div
        style={{
          backgroundImage: 'url(/assets/ui-input-body-tile.png?v=naiwa2)',
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
        }}
        className={cn(
          'relative flex-1 min-w-0 -mx-[1.5px] drop-shadow-[0_6px_10px_rgba(165,105,10,0.2)]',
          barH
        )}
      >
        <div
          className={cn(
            'absolute inset-x-0.5 rounded-full bg-[#FFFDF8] flex items-center gap-1.5 transition-shadow',
            'shadow-[inset_0_2px_5px_rgba(145,95,10,0.22),0_1px_0_rgba(255,255,255,0.85)]',
            focused && 'ring-2 ring-[#FFF6CC] bg-white',
            slotBounds,
            innerClassName
          )}
        >
          {children}
        </div>
      </div>

      {/* Right 3D Chubby Rump (`×` Butt + Splayed Hind Toasted Feet) */}
      {onButtClick ? (
        <button
          type="button"
          tabIndex={-1}
          onClick={onButtClick}
          title={buttTitle || '戳屁股上的 × 清空输入'}
          className={cn(
            'relative shrink-0 p-0 bg-transparent border-0 cursor-pointer focus:outline-none z-10 transition-transform duration-150 hover:scale-105 active:scale-95',
            barH
          )}
        >
          <img
            src="/assets/ui-input-cap-right.png?v=naiwa2"
            alt=""
            className={cn(
              'w-auto h-full block pointer-events-none drop-shadow-[0_6px_10px_rgba(165,105,10,0.24)]'
            )}
          />
          {showClearHint && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-[34%] top-[35%] w-3.5 h-3.5 rounded-full border border-[#D9381E] bg-[#FF4D4F]/20 animate-ping"
            />
          )}
        </button>
      ) : (
        <img
          src="/assets/ui-input-cap-right.png?v=naiwa2"
          alt=""
          aria-hidden="true"
          className={cn(
            'w-auto shrink-0 block pointer-events-none drop-shadow-[0_6px_10px_rgba(165,105,10,0.24)] z-10',
            barH
          )}
        />
      )}
    </div>
  );
}

/* ============================================================================
 * 2. NaiwaBellyBoxFrame — 3D 奶娃趴顶双爪扒框 + 厚实蛋黄软胶肉墙 + 奶白大肚皮框 + 双短腿撑底
 *    Top Head & Overhanging Paws: /assets/ui-frame-top-head.png (560x245; baseline 89%, 3-finger paws overhang 11%!)
 *    Bottom Supporting Feet:      /assets/ui-frame-foot.png     (155x240; left + mirrored right)
 * ========================================================================== */
export function NaiwaBellyBoxFrame({
  focused = false,
  showHead = true,
  showFeet = true,
  headSize = 'md',
  headAlign = 'right',
  headerSlot,
  className,
  bellyClassName,
  children,
}: {
  focused?: boolean;
  showHead?: boolean;
  showFeet?: boolean;
  headSize?: 'sm' | 'md' | 'lg';
  headAlign?: 'left' | 'center' | 'right';
  headerSlot?: React.ReactNode;
  className?: string;
  bellyClassName?: string;
  children: React.ReactNode;
}) {
  // Authentic bald bowling-pin deadpan Naiwa peeker (480x455, baseline at 92.5%, 3-finger paws overhang 7.5%!)
  const headCls = {
    sm: 'h-12 -mb-[4px]',
    md: 'h-16 -mb-[5px]',
    lg: 'h-20 -mb-[6px]',
  }[headSize];

  const alignCls = {
    left: 'justify-start pl-5',
    center: 'justify-center',
    right: 'justify-end pr-5',
  }[headAlign];

  return (
    <div className={cn('relative w-full flex flex-col', className)}>
      {/* Top Row: Optional Label/Counter + 3D Peeking Naiwa Head & Overhanging Toasted Paws */}
      {(showHead || headerSlot) && (
        <div
          className={cn(
            'relative z-20 flex items-end',
            headerSlot ? 'justify-between px-2' : alignCls
          )}
        >
          {headerSlot && <div className="pb-1.5 min-w-0 flex-1">{headerSlot}</div>}
          {showHead && (
            <img
              src="/assets/ui-frame-top-head.png?v=naiwa2"
              alt=""
              aria-hidden="true"
              className={cn(
                'w-auto shrink-0 block select-none pointer-events-none drop-shadow-[0_-3px_8px_rgba(175,115,15,0.18)] transition-transform duration-200',
                headCls,
                focused && '-translate-y-0.5 scale-[1.03]'
              )}
            />
          )}
        </div>
      )}

      {/* Thick 3D Sculpted Golden-Yellow Soft-Clay Body Rim wrapping the Recessed Milky-Cream Belly Panel */}
      <div
        className={cn(
          'relative z-10 rounded-[28px] p-2 sm:p-2.5 transition-all duration-200',
          'bg-gradient-to-b from-[#FFE478] via-[#FFC629] to-[#E89C08]',
          'border border-[#F5BD28]',
          'shadow-[0_6px_0_0_#C97D00,0_14px_28px_-6px_rgba(170,110,10,0.3),inset_0_2.5px_2px_rgba(255,255,255,0.88)]',
          focused &&
            'ring-4 ring-[#FFC629]/35 shadow-[0_7px_0_0_#C97D00,0_18px_34px_-6px_rgba(235,150,10,0.4),inset_0_2.5px_2px_rgba(255,255,255,0.92)]'
        )}
      >
        <div
          className={cn(
            'relative w-full rounded-[20px] bg-[#FFFDF8] text-[#4A3510]',
            'shadow-[inset_0_3px_8px_rgba(155,100,12,0.18),0_1px_0_rgba(255,255,255,0.9)]',
            bellyClassName
          )}
        >
          {children}
        </div>
      </div>

      {/* Bottom Supporting 3D Chubby Toasted Legs & 3-Toed Feet */}
      {showFeet && (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none relative z-0 flex items-start justify-between px-7 -mt-2"
        >
          <img
            src="/assets/ui-frame-foot.png"
            alt=""
            className="h-7 w-auto object-contain drop-shadow-[0_5px_6px_rgba(120,75,10,0.25)]"
          />
          <img
            src="/assets/ui-frame-foot.png"
            alt=""
            className="h-7 w-auto object-contain scale-x-[-1] drop-shadow-[0_5px_6px_rgba(120,75,10,0.25)]"
          />
        </div>
      )}
    </div>
  );
}
