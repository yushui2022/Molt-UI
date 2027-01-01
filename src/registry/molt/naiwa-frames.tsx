import React from 'react';
import { cn } from '@/lib/utils';

/* ============================================================================
 * 1. NaiwaBodyButtonFrame — 100% 3D 奶娃肉身三段式无缝伸缩按钮 & 徽章骨架
 *    彻底淘汰一切 CSS 圆角果冻胶囊！每一个按钮/标签都是真实的 3D 哑光陶土奶娃肉体：
 *    - primary:   左端秃头死鱼眼奶娃 + 挖煤爪抱肚 -> 哑光大白肚皮文字区 -> 右端无尾 × 屁股 + 挖煤双脚
 *    - secondary: 左右两只 3D 烟熏黑褐挖煤爪向两侧死拽一张哑光肚皮肉条
 *    - accent:    草本泥塑橄榄陶土色奶娃肉身（左头抱爪 -> 羊皮肚皮 -> 右 × 屁股双脚）
 *    - danger:    红温憋气 ◉_o 瞳孔地震奶娃肉身（左红温头 -> 腮红肚皮 -> 右红温 × 屁股双脚）
 * ========================================================================== */
export type NaiwaBodyButtonVariant = 'primary' | 'secondary' | 'accent' | 'danger';

const BODY_BTN_SLICES: Record<
  NaiwaBodyButtonVariant,
  { left: string; mid: string; right: string; mirrorRight?: boolean; textCls: string }
> = {
  primary: {
    left: '/assets/ui-btn-head-left.png',
    mid: '/assets/ui-btn-belly-mid.png',
    right: '/assets/ui-btn-butt-right.png',
    textCls: 'text-[#3D290C]',
  },
  secondary: {
    left: '/assets/ui-paw-cap-left.png',
    mid: '/assets/ui-paw-belly-mid.png',
    right: '/assets/ui-paw-cap-left.png',
    mirrorRight: true,
    textCls: 'text-[#3D290C]',
  },
  accent: {
    left: '/assets/ui-btn-sage-left.png',
    mid: '/assets/ui-btn-sage-mid.png',
    right: '/assets/ui-btn-sage-right.png',
    textCls: 'text-[#24361C]',
  },
  danger: {
    left: '/assets/ui-btn-overheat-left.png',
    mid: '/assets/ui-btn-overheat-mid.png',
    right: '/assets/ui-btn-overheat-right.png',
    textCls: 'text-[#5C190C]',
  },
};

export function NaiwaBodyButtonFrame({
  variant = 'primary',
  size = 'md',
  className,
  innerClassName,
  children,
}: {
  variant?: NaiwaBodyButtonVariant;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}) {
  const cfg = BODY_BTN_SLICES[variant];
  const hCls = {
    xs: 'h-7 text-[11px]',
    sm: 'h-10 text-xs',
    md: 'h-12 text-xs sm:text-sm',
    lg: 'h-14 text-sm sm:text-base',
  }[size];

  const padCls = {
    xs: 'px-1.5 gap-1',
    sm: 'px-2 gap-1.5',
    md: 'px-3 gap-2',
    lg: 'px-4 gap-2.5',
  }[size];

  return (
    <span
      className={cn(
        'relative inline-flex items-center select-none drop-shadow-[0_6px_12px_rgba(115,76,18,0.24)]',
        hCls,
        className
      )}
    >
      <img
        src={cfg.left}
        alt=""
        aria-hidden="true"
        className="h-full w-auto shrink-0 block pointer-events-none select-none z-10"
      />
      <span
        style={{
          backgroundImage: `url(${cfg.mid})`,
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
        }}
        className={cn(
          'relative h-full flex-1 min-w-max -mx-[2px] inline-flex items-center justify-center font-black whitespace-nowrap',
          padCls,
          cfg.textCls,
          innerClassName
        )}
      >
        <span className="relative z-20 inline-flex items-center gap-1.5 -mt-[1px]">{children}</span>
      </span>
      <img
        src={cfg.right}
        alt=""
        aria-hidden="true"
        className={cn(
          'h-full w-auto shrink-0 block pointer-events-none select-none z-10',
          cfg.mirrorRight && 'scale-x-[-1]'
        )}
      />
    </span>
  );
}

/* ============================================================================
 * 2. NaiwaSausageFrame — 3D 横躺腊肠奶娃身体单行录入框
 *    Left Cap:  /assets/ui-input-cap-left.png  (260x250)
 *    Mid Tile:  /assets/ui-input-body-tile.png (64x250)
 *    Right Cap: /assets/ui-input-cap-right.png (320x250, with clickable `×` butt!)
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
  const slotBounds = 'top-[25%] bottom-[29%] px-3';

  return (
    <div
      className={cn(
        'group/sausage relative flex items-center w-full select-none transition-transform duration-150',
        focused && 'scale-[1.01]',
        className
      )}
    >
      <img
        src="/assets/ui-input-cap-left.png?v=naiwa2"
        alt=""
        aria-hidden="true"
        className={cn(
          'w-auto shrink-0 block pointer-events-none drop-shadow-[0_6px_10px_rgba(145,95,15,0.24)] z-10',
          barH
        )}
      />

      <div
        style={{
          backgroundImage: 'url(/assets/ui-input-body-tile.png?v=naiwa2)',
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
        }}
        className={cn(
          'relative flex-1 min-w-0 -mx-[1.5px] drop-shadow-[0_6px_10px_rgba(145,95,15,0.2)]',
          barH
        )}
      >
        <div
          className={cn(
            'absolute inset-x-0.5 rounded-full bg-[#FAF2DF] flex items-center gap-1.5 transition-shadow',
            'shadow-[inset_0_2px_5px_rgba(125,82,14,0.22),0_1px_0_rgba(255,255,255,0.75)]',
            focused && 'ring-2 ring-[#E8B84B] bg-[#FFFDF7]',
            slotBounds,
            innerClassName
          )}
        >
          {children}
        </div>
      </div>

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
            className="w-auto h-full block pointer-events-none drop-shadow-[0_6px_10px_rgba(145,95,15,0.24)]"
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
            'w-auto shrink-0 block pointer-events-none drop-shadow-[0_6px_10px_rgba(145,95,15,0.24)] z-10',
            barH
          )}
        />
      )}
    </div>
  );
}

/* ============================================================================
 * 3. NaiwaBellyBoxFrame — 100% 真·3D 吞卡躯干三段式纵向无缝容器（彻底拒绝“普通白框顶上贴个小头”！）
 *    Top Cap:    /assets/ui-card-torso-top.png    (720x161 — 无脖子秃头从宽厚陶土肩膀上直接长出 + 肚皮顶沿)
 *    Middle Rib: /assets/ui-card-torso-mid.png    (720x64  — 左右厚实 3D 陶土肋骨肉墙 + 凹陷哑光大白肚皮内腔)
 *    Bottom Cap: /assets/ui-card-torso-bottom.png (720x138 — 下腹胯骨肉墙收口 + 两只短粗挖煤三趾脚稳稳立地)
 * ========================================================================== */
export function NaiwaBellyBoxFrame({
  focused = false,
  showHead = true,
  showFeet = true,
  headSize: _headSize = 'md',
  headAlign: _headAlign = 'center',
  headerSlot,
  darkCavity = false,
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
  darkCavity?: boolean;
  className?: string;
  bellyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        'relative w-full flex flex-col select-auto drop-shadow-[0_14px_26px_rgba(120,78,16,0.24)] transition-transform duration-200',
        focused && 'scale-[1.008]',
        className
      )}
    >
      {headerSlot && <div className="px-4 pb-1">{headerSlot}</div>}

      {/* Top 3D Molded Head + Wide Clay Shoulders */}
      <img
        src="/assets/ui-card-torso-top.png"
        alt=""
        aria-hidden="true"
        className={cn(
          'w-full h-auto block pointer-events-none select-none z-10',
          !showHead && 'max-h-8 object-cover object-bottom'
        )}
      />

      {/* Seamless 3D Clay Rib Walls + Recessed Matte Cream Belly Interior (x = 9.5%..90.5%) */}
      <div
        style={{
          backgroundImage: 'url(/assets/ui-card-torso-mid.png)',
          backgroundSize: '100% 100%',
          backgroundRepeat: 'repeat-y',
        }}
        className="relative w-full -my-[2px] px-[9.5%] py-1 z-10"
      >
        <div
          className={cn(
            'relative w-full text-[#3D290C]',
            darkCavity &&
              'rounded-2xl bg-[#241A10] text-[#F7ECDA] border-2 border-[#4E3820] shadow-[inset_0_4px_14px_rgba(0,0,0,0.55)] overflow-hidden',
            bellyClassName
          )}
        >
          {children}
        </div>
      </div>

      {/* Bottom 3D Sculpted Lower Belly Hips + Two Stubby Smoky Coal-Dusted Feet */}
      <img
        src="/assets/ui-card-torso-bottom.png"
        alt=""
        aria-hidden="true"
        className={cn(
          'w-full h-auto block pointer-events-none select-none z-10',
          !showFeet && 'max-h-7 object-cover object-top'
        )}
      />
    </div>
  );
}
