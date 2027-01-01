import React, { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { type MoltSkin } from './theme';
import { playMoltSfx } from './sfx';

/* ============================================================================
 * 1. NaiwaOuroborosSpinner — 3D 自己咬自己 × 屁股莫比乌斯加载环
 * Sprite: /assets/ui-ouroboros-spinner.png
 * ========================================================================== */
export function NaiwaOuroborosSpinner({
  size = 'md',
  speed = 'normal',
  label = '正在追咬自己的屁股死循环加载中...',
  className,
}: {
  skin?: MoltSkin;
  size?: 'sm' | 'md' | 'lg';
  speed?: 'normal' | 'turbo';
  label?: string;
  className?: string;
}) {
  const [turbo, setTurbo] = useState(speed === 'turbo');
  const dim = { sm: 'w-14 h-14', md: 'w-24 h-24', lg: 'w-32 h-32' }[size];

  return (
    <div
      onClick={() => {
        playMoltSfx('boing');
        setTurbo((t) => !t);
      }}
      className={cn(
        'inline-flex flex-col items-center gap-2 select-none cursor-pointer group',
        className
      )}
      title="点击切换疯狗高速自转档位！"
    >
      {/* Separate outer hover-scale wrapper from inner animate-spin img! */}
      <span className={cn('inline-flex transition-transform duration-200 group-hover:scale-105', dim)}>
        <img
          src="/assets/ui-ouroboros-spinner.png"
          alt="Ouroboros Naiwa Spinner"
          style={{ animationDuration: turbo ? '0.55s' : '2.2s' }}
          className="w-full h-full object-contain animate-spin drop-shadow-[0_10px_18px_rgba(175,115,15,0.3)]"
        />
      </span>
      {label && (
        <span className="text-xs font-black text-[#5C4014] px-3 py-1 rounded-full bg-[#FFF4CC] border border-[#ECCB74]">
          {turbo ? '🌪️ 陀螺疯转超频中（点我减速）' : label}
        </span>
      )}
    </div>
  );
}

/* ============================================================================
 * 2. NaiwaStompCheckbox — 3D 挖煤大脚一脚踩扁豆腐块奶娃复选框
 * Dual pre-mounted sprites => 60fps cross-fade/squash without blank network flicker!
 * Sprites: /assets/ui-tofu-cube.png (OFF) <-> /assets/ui-tofu-stomped.png (ON)
 * ========================================================================== */
export function NaiwaStompCheckbox({
  checked,
  onCheckedChange,
  label,
  description,
  className,
}: {
  skin?: MoltSkin;
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
  label: string;
  description?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => {
        playMoltSfx('stomp');
        onCheckedChange(!checked);
      }}
      className={cn(
        'group inline-flex items-center gap-3.5 p-2.5 pr-4 rounded-3xl bg-[#FFFDF8] border-2 border-[#EED394] hover:border-[#F5B82E] shadow-sm cursor-pointer select-none transition-all duration-150 text-left',
        checked && 'bg-gradient-to-r from-[#FFF9E4] to-[#E8F8EE] border-[#7CC9A2]',
        className
      )}
    >
      <div className="relative w-16 h-16 shrink-0">
        {/* OFF Frame: Square Tofu Cube Naiwa */}
        <img
          src="/assets/ui-tofu-cube.png"
          alt="Unchecked Tofu Cube Naiwa"
          className={cn(
            'pointer-events-none absolute inset-0 w-full h-full object-contain drop-shadow-[0_6px_10px_rgba(160,110,15,0.25)] transition-all duration-150 ease-out',
            checked
              ? 'opacity-0 scale-x-110 scale-y-75 translate-y-2'
              : 'opacity-100 scale-100 group-hover:scale-105'
          )}
        />
        {/* ON Frame: Foot Stomping Tofu Cube Naiwa + 3D Green Check */}
        <img
          src="/assets/ui-tofu-stomped.png"
          alt="Stomped Checked Naiwa"
          className={cn(
            'pointer-events-none absolute inset-0 w-full h-full object-contain drop-shadow-[0_6px_10px_rgba(160,110,15,0.25)] transition-all duration-150 ease-out',
            checked
              ? 'opacity-100 scale-105 translate-y-0'
              : 'opacity-0 scale-90 -translate-y-2'
          )}
        />
      </div>
      <div>
        <div className="text-xs sm:text-sm font-black text-[#4A3510]">{label}</div>
        {description && (
          <div className="text-[11px] font-semibold text-[#8C6D3F] mt-0.5">{description}</div>
        )}
      </div>
    </button>
  );
}

/* ============================================================================
 * 3. NaiwaMultiChinStepper — 3D 无限叠双下巴计数器 (点 +1 脖子底下真多长一层 3D 肉下巴！)
 * Sprites: /assets/ui-jaw-top.png + N × /assets/ui-chin-roll.png
 * ========================================================================== */
export function NaiwaMultiChinStepper({
  value,
  min = 1,
  max = 7,
  onChange,
  label = '双下巴层数步进器',
  className,
}: {
  skin?: MoltSkin;
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
  label?: string;
  className?: string;
}) {
  const count = Math.max(min, Math.min(max, value));

  const step = (delta: number) => {
    const next = Math.max(min, Math.min(max, count + delta));
    if (next !== count) {
      playMoltSfx('chin');
      onChange(next);
    }
  };

  return (
    <div
      className={cn(
        'p-4 rounded-[28px] bg-[#FFFDF8] border border-[#ECCB74] shadow-md flex flex-col items-center select-none',
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 w-full mb-3">
        <span className="text-xs font-black text-[#4A3510]">{label}</span>
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            disabled={count <= min}
            onClick={() => step(-1)}
            className="px-3 py-1 rounded-full bg-[#5C432A] text-[#FFF7E0] text-xs font-black disabled:opacity-35 cursor-pointer hover:brightness-110 active:scale-95 transition-all"
          >
            − 抽脂一层
          </button>
          <span className="px-2.5 py-0.5 rounded-full bg-[#FFE484] text-[#4A3208] text-xs font-black">
            {count} 层下巴
          </span>
          <button
            type="button"
            disabled={count >= max}
            onClick={() => step(1)}
            className="px-3 py-1 rounded-full bg-gradient-to-b from-[#FFE57F] to-[#FFA800] text-[#4A3208] text-xs font-black shadow-[0_2.5px_0_0_#D98600] disabled:opacity-35 cursor-pointer active:translate-y-0.5 transition-all"
          >
            + 再胖一层
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center w-44 py-1">
        <img
          src="/assets/ui-jaw-top.png"
          alt="Top Head"
          className="w-40 h-auto block z-20 drop-shadow-sm"
        />
        {Array.from({ length: count }).map((_, idx) => (
          <img
            key={idx}
            src="/assets/ui-chin-roll.png"
            alt={`Chin Roll ${idx + 1}`}
            style={{
              width: `${Math.min(100, 86 + idx * 3)}%`,
              zIndex: 19 - idx,
            }}
            className="-mt-2.5 h-7 object-fill block drop-shadow-[0_4px_6px_rgba(165,105,10,0.22)] animate-molt-pop"
          />
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. NaiwaOwlKnob — 猫头鹰 360° 拧断脖子参数圆旋钮
 * Supports direct 360° pointer-drag rotation on the 3D head dial AND zero-lag slider!
 * Sprite: /assets/ui-knob-head.png
 * ========================================================================== */
export function NaiwaOwlKnob({
  value,
  onChange,
  label = '360° 拧脖子旋钮',
  className,
}: {
  skin?: MoltSkin;
  value: number; // 0..100
  onChange: (next: number) => void;
  label?: string;
  className?: string;
}) {
  const dialRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const movedRef = useRef(false);

  const clamped = Math.max(0, Math.min(100, value));
  const deg = Math.round((clamped / 100) * 360);

  const updateAngleFromPointer = (clientX: number, clientY: number) => {
    const el = dialRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    // 0 deg at top (12 o'clock), clockwise 0..360
    const rad = Math.atan2(clientX - cx, -(clientY - cy));
    const normalizedDeg = ((rad * 180) / Math.PI + 360) % 360;
    onChange(Math.round((normalizedDeg / 360) * 100));
  };

  return (
    <div
      className={cn(
        'p-4 rounded-[28px] bg-[#FFFDF8] border border-[#ECCB74] shadow-md flex flex-col items-center gap-2.5 select-none',
        className
      )}
    >
      <div className="text-xs font-black text-[#4A3510]">
        {label} · <span className="text-[#D97706]">{deg}°</span>
        {deg > 145 && deg < 215 ? '（脖子拧反啦！）' : ''}
      </div>

      <div
        ref={dialRef}
        onPointerDown={(e) => {
          e.preventDefault();
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          movedRef.current = false;
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          movedRef.current = true;
          updateAngleFromPointer(e.clientX, e.clientY);
        }}
        onPointerUp={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
          const wasMoved = movedRef.current;
          setDragging(false);
          if (!wasMoved) {
            playMoltSfx('twist');
            onChange(clamped >= 100 ? 0 : Math.min(100, clamped + 25));
          } else {
            playMoltSfx('twist');
          }
        }}
        className={cn(
          'relative w-28 h-28 rounded-full bg-gradient-to-b from-[#FAF0D4] to-[#EAD39C] p-2 shadow-inner flex items-center justify-center touch-none',
          dragging ? 'cursor-grabbing ring-4 ring-[#FFC629]/35' : 'cursor-grab hover:brightness-[1.02]'
        )}
        title="按住直接旋转 3D 奶娃脑袋，或点击旋转 90°！"
      >
        <img
          src="/assets/ui-knob-head.png"
          alt="360 Owl Knob Head"
          style={{ transform: `rotate(${deg}deg)` }}
          className={cn(
            'pointer-events-none w-full h-full object-contain drop-shadow-[0_6px_12px_rgba(155,100,10,0.3)]',
            !dragging && 'transition-transform duration-150 ease-out'
          )}
        />
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={clamped}
        onPointerDown={() => setDragging(true)}
        onPointerUp={() => setDragging(false)}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-36 accent-[#F59E0B] cursor-ew-resize"
      />
    </div>
  );
}

/* ============================================================================
 * 5. NaiwaHeadStuckToast — 3D 倒栽葱插进通知框里乱蹬腿翘 `×` 屁股通知条
 * Sprite: /assets/ui-headstuck-legs.png
 * ========================================================================== */
export function NaiwaHeadStuckToast({
  title = '紧急通知：奶娃降落时脸先着地卡进通知栏里了！',
  description = '戳上面露在外面乱蹬的 × 屁股可把它拔出来关掉通知',
  onDismiss,
  className,
}: {
  skin?: MoltSkin;
  title?: string;
  description?: string;
  onDismiss?: () => void;
  className?: string;
}) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return (
      <button
        type="button"
        onClick={() => setDismissed(false)}
        className="px-4 py-2 rounded-full bg-[#FFF0B8] border border-[#E5B84B] text-xs font-black text-[#5C4014] cursor-pointer hover:bg-[#FFE699] transition-colors"
      >
        啵！拔出来了 —— 点此让它再倒栽葱摔进来一次
      </button>
    );
  }

  return (
    <div className={cn('relative pt-20 select-none animate-molt-pop', className)}>
      {/* Separate outer hover-scale button from inner animate-molt-wiggle img! */}
      <button
        type="button"
        onClick={() => {
          playMoltSfx('boing');
          setDismissed(true);
          onDismiss?.();
        }}
        title="戳倒栽葱屁股上的 × 把它拔出来！"
        className="group absolute top-0 right-6 w-24 h-24 z-20 cursor-pointer focus:outline-none hover:scale-110 active:scale-95 transition-transform duration-150"
      >
        <img
          src="/assets/ui-headstuck-legs.png"
          alt="Upside Down Head-Stuck Legs"
          className="w-full h-full object-contain object-bottom drop-shadow-[0_-4px_10px_rgba(160,105,15,0.25)] animate-molt-wiggle"
        />
      </button>

      <div className="relative z-10 p-4 pr-28 rounded-[24px] bg-gradient-to-r from-[#FFF7DA] via-[#FFFDF7] to-[#FFF2C2] border-2 border-[#ECCB74] shadow-[0_12px_28px_-8px_rgba(210,145,15,0.28)]">
        <span className="pointer-events-none absolute -top-1.5 right-9 w-16 h-3 rounded-full bg-[#D9981A]/35 blur-[1px]" />
        <div className="text-xs sm:text-sm font-black text-[#4A3510]">{title}</div>
        <div className="text-[11px] font-semibold text-[#8C6D3F] mt-1">{description}</div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 6. NaiwaTongueScroll — 3D 吐出一米长粉红舌头当圣旨卷轴折叠框
 * Sprite: /assets/ui-tongue-head.png
 * ========================================================================== */
export function NaiwaTongueScroll({
  buttonText = '点我吐出一米长舌头看隐藏圣旨',
  items = [
    '👅 第一条：严禁再写千篇一律的紫蓝渐变 AI 塑料卡片',
    '👅 第二条：关闭按钮必须扭头用死鱼眼盯着用户',
    '👅 第三条：写不出 Bug 就多揉两下大白肚皮',
  ],
  className,
}: {
  skin?: MoltSkin;
  buttonText?: string;
  items?: string[];
  className?: string;
}) {
  const [unfurled, setUnfurled] = useState(false);

  return (
    <div className={cn('flex flex-col items-center select-none w-full max-w-xs mx-auto pb-2', className)}>
      <button
        type="button"
        onClick={() => {
          playMoltSfx('boing');
          setUnfurled((u) => !u);
        }}
        className="relative z-20 w-44 cursor-pointer focus:outline-none group"
        title="点击伸长/卷回一米大舌头！"
      >
        <img
          src="/assets/ui-tongue-head.png"
          alt="3D Tongue Scroll Head"
          className="w-full h-auto block drop-shadow-[0_8px_14px_rgba(165,110,15,0.25)] group-hover:scale-[1.03] transition-transform duration-150"
        />
        {!unfurled && (
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#4A3208] text-[#FFF8E3] text-[10px] font-black whitespace-nowrap shadow-md">
            {buttonText}
          </span>
        )}
      </button>

      {unfurled && (
        <div className="w-full flex flex-col items-center -mt-1 z-10 origin-top animate-molt-pop">
          <div className="w-[52px] h-4 bg-gradient-to-b from-[#DF7977] to-[#E88383]" />
          <div className="w-full rounded-[26px] rounded-t-xl bg-gradient-to-b from-[#E88383] via-[#F29494] to-[#DE7171] text-white p-4 border-2 border-[#D16060] shadow-[0_18px_32px_rgba(185,65,65,0.35)] space-y-2 relative">
            <div className="pointer-events-none absolute inset-y-2 left-1/2 w-[2px] -translate-x-1/2 bg-[#C45454]/30 rounded-full" />
            {items.map((line, i) => (
              <div
                key={i}
                className="relative z-10 px-3 py-2 rounded-xl bg-white/90 text-[#5C1D1D] text-xs font-black shadow-sm"
              >
                {line}
              </div>
            ))}
            <button
              type="button"
              onClick={() => {
                playMoltSfx('boing');
                setUnfurled(false);
              }}
              className="relative z-10 w-full mt-1 py-1.5 rounded-full bg-[#4A1C17] text-[#FFF8E3] text-[11px] font-black cursor-pointer hover:bg-[#33110E] transition-colors"
            >
              吸溜——把一米长舌头卷回去 ▲
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 7. NaiwaButtSmashDelete — 3D 泰山压顶一屁股坐碎删除器
 * Sprite: /assets/ui-hip-drop.png
 * ========================================================================== */
export function NaiwaButtSmashDelete({
  initialItems = ['紫蓝渐变模板.tsx', '无聊白底卡片.css', 'AI塑料味文案.md'],
  className,
}: {
  skin?: MoltSkin;
  initialItems?: string[];
  className?: string;
}) {
  const [items, setItems] = useState(initialItems);
  const [smashingIdx, setSmashingIdx] = useState<number | null>(null);

  const smashItem = (idx: number) => {
    if (smashingIdx !== null) return;
    playMoltSfx('smash');
    setSmashingIdx(idx);
    setTimeout(() => {
      setItems((prev) => prev.filter((_, i) => i !== idx));
      setSmashingIdx(null);
    }, 300);
  };

  return (
    <div className={cn('space-y-3 select-none', className)}>
      <div className="text-xs font-black text-[#5C4014]">
        点击任意垃圾标签 —— 召唤奶娃从天而降<strong>一屁股坐碎删除</strong>：
      </div>

      {items.length === 0 ? (
        <button
          type="button"
          onClick={() => setItems(initialItems)}
          className="px-4 py-2 rounded-full bg-[#FFE484] text-[#4A3208] text-xs font-black cursor-pointer hover:bg-[#FFD95A] transition-colors"
        >
          全部被一屁股坐扁啦！点此恢复靶子
        </button>
      ) : (
        <div className="flex flex-wrap items-center gap-3 pt-11">
          {items.map((it, idx) => {
            const isSmashing = smashingIdx === idx;
            return (
              <button
                key={it}
                type="button"
                onClick={() => smashItem(idx)}
                className="group relative inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#FFFDF8] border-2 border-[#ECCB74] hover:border-[#E04F4F] text-xs font-black text-[#4A3510] cursor-pointer transition-all"
              >
                <img
                  src="/assets/ui-hip-drop.png"
                  alt="Hip Drop Delete"
                  className={cn(
                    'pointer-events-none absolute left-1/2 -translate-x-1/2 w-16 h-16 object-contain transition-all duration-150 z-20 drop-shadow-md',
                    isSmashing
                      ? '-top-3 scale-x-125 scale-y-75 opacity-100'
                      : '-top-14 opacity-0 group-hover:opacity-100 group-hover:-top-12'
                  )}
                />
                <span
                  className={cn(
                    'transition-all duration-150',
                    isSmashing && 'scale-x-125 scale-y-50 opacity-35'
                  )}
                >
                  🗑️ {it}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 8. NaiwaCentipedeProgress — 3D 多足毛毛虫越长越多腿进度条
 * Sprites: /assets/ui-butt-close.png + N × /assets/ui-centipede-seg.png + /assets/ui-neck-head.png
 * ========================================================================== */
export function NaiwaCentipedeProgress({
  segments = 4,
  maxSegments = 7,
  onChange,
  className,
}: {
  skin?: MoltSkin;
  segments?: number;
  maxSegments?: number;
  onChange?: (next: number) => void;
  className?: string;
}) {
  const [internal, setInternal] = useState(segments);
  const count = Math.max(1, Math.min(maxSegments, onChange ? segments : internal));
  const setCount = (n: number) => {
    const clamped = Math.max(1, Math.min(maxSegments, n));
    setInternal(clamped);
    onChange?.(clamped);
    playMoltSfx('chin');
  };

  return (
    <div className={cn('space-y-3 select-none', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-black text-[#4A3510]">
          🐛 奶娃多足毛毛虫进度条（当前长出 {(count + 1) * 2} 条挖煤腿 ·{' '}
          {Math.round((count / maxSegments) * 100)}%）
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            disabled={count <= 1}
            onClick={() => setCount(count - 1)}
            className="px-2.5 py-1 rounded-full bg-[#FFF0B8] text-[#5C4014] text-xs font-black cursor-pointer disabled:opacity-40 hover:bg-[#FFE694] transition-colors"
          >
            − 少长一节腿
          </button>
          <button
            type="button"
            disabled={count >= maxSegments}
            onClick={() => setCount(count + 1)}
            className="px-2.5 py-1 rounded-full bg-gradient-to-b from-[#FFE57F] to-[#FFA800] text-[#4A3208] text-xs font-black shadow-[0_2px_0_0_#D98600] cursor-pointer disabled:opacity-40 active:translate-y-0.5 transition-all"
          >
            + 多长一节腿
          </button>
        </div>
      </div>

      <div className="p-3 rounded-[26px] bg-[#FFFDF8] border border-[#ECCB74] overflow-x-auto">
        <div className="inline-flex items-end min-h-[72px] px-2">
          <img
            src="/assets/ui-butt-close.png"
            alt="Centipede Tail"
            className="w-11 h-16 object-contain shrink-0 z-10"
          />
          {Array.from({ length: count }).map((_, idx) => (
            <img
              key={idx}
              src="/assets/ui-centipede-seg.png"
              alt={`Leg Segment ${idx + 1}`}
              style={{ zIndex: 20 + idx }}
              className="w-12 h-12 object-contain -ml-3.5 shrink-0 animate-molt-pop"
            />
          ))}
          <img
            src="/assets/ui-neck-head.png"
            alt="Centipede Head"
            className="w-[104px] h-9 object-contain -ml-6 mb-2.5 shrink-0 z-40"
          />
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 9. NaiwaBellyRollsAccordion — 扒开米其林三层肥肚腩肉褶子折叠手风琴
 * Sprite: /assets/ui-chin-roll.png
 * ========================================================================== */
export function NaiwaBellyRollsAccordion({
  items,
  className,
}: {
  skin?: MoltSkin;
  items: { id: string; title: string; secret: string }[];
  className?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className={cn('w-full max-w-md mx-auto flex flex-col items-center select-none', className)}>
      <img src="/assets/ui-jaw-top.png" alt="Accordion Head" className="w-44 h-auto -mb-2 z-20" />

      {items.map((it, idx) => {
        const isOpen = openId === it.id;
        return (
          <div key={it.id} className="w-full flex flex-col items-center">
            <button
              type="button"
              onClick={() => {
                playMoltSfx('chin');
                setOpenId(isOpen ? null : it.id);
              }}
              className="relative w-full h-12 flex items-center justify-center cursor-pointer focus:outline-none group -mt-1.5"
              style={{ zIndex: 15 - idx }}
            >
              <img
                src="/assets/ui-chin-roll.png"
                alt="Belly Fat Roll"
                className="absolute inset-0 w-full h-full object-fill drop-shadow-[0_6px_10px_rgba(165,105,10,0.25)] group-hover:scale-x-[1.02] transition-transform duration-150"
              />
              <span className="relative z-10 px-3 py-0.5 rounded-full bg-white/85 text-[#4A3208] text-xs font-black shadow-sm">
                {isOpen ? '🔽 已扒开这层肚腩褶子：' : '▶️ 扒开第 ' + (idx + 1) + ' 层肥肚腩：'}{' '}
                {it.title}
              </span>
            </button>

            {isOpen && (
              <div className="w-[88%] px-4 py-3 -mt-1 mb-1 rounded-2xl bg-[#FFFDF7] border-2 border-[#ECCB74] text-xs font-bold text-[#5C4014] shadow-inner z-0 animate-molt-pop">
                {it.secret}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 10. NaiwaFootKickPagination — 3D 左右挖煤鸡腿大脚丫踢圆头分页器
 * Sprites: /assets/ui-foot-kick.png + /assets/ui-knob-head.png
 * ========================================================================== */
export function NaiwaFootKickPagination({
  page,
  totalPages = 5,
  onPageChange,
  className,
}: {
  skin?: MoltSkin;
  page: number;
  totalPages?: number;
  onPageChange: (next: number) => void;
  className?: string;
}) {
  const kick = (next: number) => {
    playMoltSfx('stomp');
    onPageChange(Math.max(1, Math.min(totalPages, next)));
  };

  return (
    <div className={cn('inline-flex flex-wrap items-center gap-2 select-none', className)}>
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => kick(page - 1)}
        className="group relative inline-flex items-center justify-center w-24 h-10 cursor-pointer disabled:opacity-35 active:-translate-x-1 transition-transform"
        title="左挖煤脚踹回上一页"
      >
        <img
          src="/assets/ui-foot-kick.png"
          alt="Prev Kick Foot"
          className="w-full h-full object-contain scale-x-[-1] drop-shadow"
        />
        <span className="absolute right-2 text-[10px] font-black text-[#4A3208] bg-white/85 px-1.5 rounded-full">
          上一脚
        </span>
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
        const active = p === page;
        return (
          <button
            key={p}
            type="button"
            onClick={() => kick(p)}
            className={cn(
              'relative w-10 h-10 flex items-center justify-center text-xs font-black cursor-pointer transition-all duration-150',
              active
                ? 'scale-[1.15]'
                : 'rounded-full bg-[#FFFDF8] border border-[#EAD096] text-[#7A5B2E] hover:bg-[#FFF2C2]'
            )}
          >
            {active && (
              <img
                src="/assets/ui-knob-head.png"
                alt="Rolling Head Ball"
                style={{ transform: `rotate(${(p - 1) * 72}deg)` }}
                className="absolute inset-0 w-full h-full object-contain drop-shadow transition-transform duration-300"
              />
            )}
            <span
              className={cn(
                'relative z-10',
                active && 'px-1.5 py-0.2 rounded-full bg-white/85 text-[#4A3208]'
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
        onClick={() => kick(page + 1)}
        className="group relative inline-flex items-center justify-center w-24 h-10 cursor-pointer disabled:opacity-35 active:translate-x-1 transition-transform"
        title="右挖煤脚踹去下一页"
      >
        <img
          src="/assets/ui-foot-kick.png"
          alt="Next Kick Foot"
          className="w-full h-full object-contain drop-shadow"
        />
        <span className="absolute left-2 text-[10px] font-black text-[#4A3208] bg-white/85 px-1.5 rounded-full">
          下一脚
        </span>
      </button>
    </div>
  );
}

/* ============================================================================
 * 11. NaiwaAwoogaButton — 3D 眼珠弹出三寸望远镜搜索/预览按钮
 * Sprite: /assets/ui-awooga-eyes.png
 * ========================================================================== */
export function NaiwaAwoogaButton({
  label = '眼珠弹出三寸放大预览',
  onClick,
  className,
}: {
  skin?: MoltSkin;
  label?: string;
  onClick?: () => void;
  className?: string;
}) {
  const [popped, setPopped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        playMoltSfx('boing');
        setPopped((p) => !p);
        onClick?.();
      }}
      className={cn(
        'group inline-flex items-center gap-2.5 pl-2 pr-5 py-1.5 rounded-full bg-gradient-to-b from-[#FFE680] via-[#FFC928] to-[#F5A300] text-[#4A3208] border border-[#F5BD28] shadow-[0_5px_0_0_#D98600] cursor-pointer select-none hover:-translate-y-0.5 active:translate-y-1 transition-all',
        className
      )}
    >
      <img
        src="/assets/ui-awooga-eyes.png"
        alt="Awooga Eye-Pop Naiwa"
        className={cn(
          'w-12 h-14 -my-2 object-contain drop-shadow transition-transform duration-200 group-hover:scale-[1.15] group-hover:translate-x-1',
          popped && 'scale-125 translate-x-1.5'
        )}
      />
      <span className="text-xs sm:text-sm font-black">
        {popped ? '👀 看清了！纯正 3D 无塑料！' : label}
      </span>
    </button>
  );
}

/* ============================================================================
 * 12. NaiwaNavelPopover — 3D 双手扒开肚脐眼漩涡深渊气泡窗
 * Floating absolute popover => zero card height jump when opened!
 * Sprite: /assets/ui-navel-portal.png
 * ========================================================================== */
export function NaiwaNavelPopover({
  secretText = '🌀 你凝视肚脐眼时，肚脐眼也在凝视你（藏着 2 吨零食的异次元口袋）！',
  className,
}: {
  skin?: MoltSkin;
  secretText?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={cn(
        'relative inline-flex flex-col items-center select-none pt-6',
        open && 'z-40',
        className
      )}
    >
      {open && (
        <div className="absolute bottom-full mb-1 w-64 px-4 py-2.5 rounded-2xl bg-[#3D2912] text-[#FFF7DF] text-xs font-bold shadow-xl text-center z-50 animate-molt-pop">
          {secretText}
          <span className="pointer-events-none absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-[#3D2912]" />
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          playMoltSfx('boing');
          setOpen((o) => !o);
        }}
        className="group relative w-40 cursor-pointer focus:outline-none"
        title="点击扒开肚脐眼看看里面藏着什么！"
      >
        <img
          src="/assets/ui-navel-portal.png"
          alt="3D Navel Portal"
          className={cn(
            'w-full h-auto block drop-shadow-[0_10px_18px_rgba(165,110,15,0.28)] transition-transform duration-200 group-hover:scale-105',
            open && 'scale-105'
          )}
        />
        <span className="mt-1.5 inline-block px-3 py-0.5 rounded-full bg-[#FFF0B8] text-[#5C4014] text-[10px] font-black">
          {open ? '已打开异次元肚脐（点我合上）' : '点此凝视漩涡肚脐眼'}
        </span>
      </button>
    </div>
  );
}
