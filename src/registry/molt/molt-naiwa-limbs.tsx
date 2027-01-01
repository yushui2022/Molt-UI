import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { playMoltSfx } from './sfx';

/* ============================================================================
 * MODULE 4: COAL-MINING PALM, BICEP, TUG-OF-WAR & FEET CONTROLS (15 COMPONENTS)
 * ========================================================================== */

const FINGER_SPOTS = [
  { left: '12%', top: '26%', label: '1' },
  { left: '29%', top: '12%', label: '2' },
  { left: '49%', top: '8%', label: '3' },
  { left: '68%', top: '13%', label: '4' },
  { left: '84%', top: '36%', label: '5' },
];

/** 1. NaiwaFingerCountRating — 掰挖煤五根圆手指打分器 (1–5 指) */
export function NaiwaFingerCountRating({
  value = 4,
  onChange,
  className,
}: {
  value?: number;
  onChange?: (n: number) => void;
  className?: string;
}) {
  const [val, setVal] = useState(value);

  return (
    <div className={cn('inline-flex flex-col items-center gap-1.5 select-none', className)}>
      <div className="relative w-40 h-48">
        <img
          src="/assets/ui-five-finger-palm.png"
          alt="5-Finger Coal Palm"
          className="w-full h-full object-contain block pointer-events-none drop-shadow-[0_12px_20px_rgba(165,105,10,0.28)]"
        />
        {FINGER_SPOTS.map((f, idx) => {
          const num = idx + 1;
          const active = num <= val;
          return (
            <button
              key={num}
              type="button"
              onClick={() => {
                playMoltSfx('pop');
                setVal(num);
                onChange?.(num);
              }}
              style={{ left: f.left, top: f.top }}
              className={cn(
                'absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full text-xs font-black cursor-pointer transition-all border-2',
                active
                  ? 'bg-gradient-to-b from-[#FFE57F] to-[#FFA800] text-[#4A3208] border-white scale-110 shadow'
                  : 'bg-[#3D2912]/70 text-[#FFF2C2]/70 border-white/40 hover:scale-105'
              )}
            >
              {num}
            </button>
          );
        })}
        <span className="pointer-events-none absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 text-sm font-black text-[#4A3208]">
          {val}指
        </span>
      </div>
      <span className="text-xs font-black text-[#4A3510]">
        🖐️ 掰挖煤手指评分：{val} / 5 根黑手指
      </span>
    </div>
  );
}

/** 2. NaiwaPalmRadialMenu — 挖煤五指山扇形指尖快捷轮盘 */
export function NaiwaPalmRadialMenu({
  actions = ['新建', '搜索', '分享', '保存', '设置'],
  onAction,
  className,
}: {
  actions?: string[];
  onAction?: (act: string) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(true);
  const [last, setLast] = useState('掌心待命');

  return (
    <div className={cn('inline-flex flex-col items-center gap-1.5 select-none', className)}>
      <div className="relative w-48 h-52 flex items-center justify-center">
        <img
          src="/assets/ui-five-finger-palm.png"
          alt="Radial Palm Menu"
          className={cn(
            'w-40 h-48 object-contain transition-transform duration-200',
            !open && 'scale-90 opacity-75'
          )}
        />
        {/* Center Palm Trigger */}
        <button
          type="button"
          onClick={() => {
            playMoltSfx('duang');
            setOpen((o) => !o);
          }}
          className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gradient-to-b from-[#FFE680] to-[#F5A800] text-[#4A3208] text-[10px] font-black border-2 border-white shadow-md cursor-pointer hover:scale-105"
        >
          {open ? '收掌' : '摊掌'}
        </button>

        {open &&
          FINGER_SPOTS.map((f, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                playMoltSfx('pop');
                setLast(actions[idx] || f.label);
                onAction?.(actions[idx] || f.label);
              }}
              style={{ left: f.left, top: f.top }}
              className="absolute -translate-x-1/2 -translate-y-1/2 px-2 py-0.5 rounded-full bg-[#FFFDF8] border-2 border-[#ECCB74] text-[10px] font-black text-[#4A3510] shadow cursor-pointer hover:bg-[#FFE484] animate-molt-pop whitespace-nowrap"
            >
              {actions[idx]}
            </button>
          ))}
      </div>
      <span className="text-xs font-black text-[#4A3510]">五指山菜单 · 已触发：{last}</span>
    </div>
  );
}

/** 3. NaiwaHighFiveSubmit — 拍挖煤手掌击掌盖印确认按钮 */
export function NaiwaHighFiveSubmit({
  onConfirm,
  className,
}: {
  onConfirm?: () => void;
  className?: string;
}) {
  const [slapped, setSlapped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        playMoltSfx('splat');
        setSlapped(true);
        onConfirm?.();
        setTimeout(() => setSlapped(false), 700);
      }}
      className={cn(
        'group relative inline-flex flex-col items-center gap-1 cursor-pointer select-none focus:outline-none',
        className
      )}
    >
      <div className="relative w-32 h-40">
        <img
          src="/assets/ui-five-finger-palm.png"
          alt="High Five Submit"
          className={cn(
            'w-full h-full object-contain drop-shadow transition-transform duration-150',
            slapped ? 'scale-[1.15] rotate-6' : 'group-hover:scale-105'
          )}
        />
        {slapped && (
          <span className="pointer-events-none absolute inset-4 rounded-full border-4 border-[#FFC629] animate-ping" />
        )}
        <span className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 px-2 py-1 rounded-full bg-white/90 text-[10px] font-black text-[#4A3208] shadow whitespace-nowrap">
          {slapped ? '啪！成交！' : '击掌提交'}
        </span>
      </div>
    </button>
  );
}

/** 4. NaiwaBicepPowerTier — 猛男秀金黄肱二头肌算力档位选择器 */
const POWER_TIERS = [
  { id: 'lite', label: '细狗省流', scale: 0.86 },
  { id: 'flash', label: '标准肉臂', scale: 0.96 },
  { id: 'pro', label: '黄金麒麟臂', scale: 1.07 },
  { id: 'ultra', label: '2吨爆肌超频', scale: 1.18 },
];

export function NaiwaBicepPowerTier({ className }: { className?: string }) {
  const [idx, setIdx] = useState(2);
  const cur = POWER_TIERS[idx];

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none', className)}>
      <div
        onClick={() => {
          playMoltSfx('boing');
          setIdx((i) => (i + 1) % POWER_TIERS.length);
        }}
        className="w-44 h-44 flex items-center justify-center cursor-pointer"
        title="点击让奶娃继续鼓大肱二头肌！"
      >
        <img
          src="/assets/ui-bicep-flex.png"
          alt="Flexing Bicep Naiwa"
          style={{ transform: `scale(${cur.scale})` }}
          className={cn(
            'w-36 h-40 object-contain transition-transform duration-200 drop-shadow-[0_12px_20px_rgba(165,105,10,0.28)]',
            idx === 3 && 'animate-molt-neck-tremor'
          )}
        />
      </div>
      <div className="flex flex-wrap justify-center gap-1">
        {POWER_TIERS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              playMoltSfx('boing');
              setIdx(i);
            }}
            className={cn(
              'px-2.5 py-0.5 rounded-full text-[10px] font-black cursor-pointer',
              i === idx ? 'bg-[#FFC629] text-[#4A3208] shadow' : 'bg-[#FFFDF8] border border-[#EAD096]'
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** 5. NaiwaTugOfWarSplitSlider — 两只奶娃死命拔河双边比例分配器 */
export function NaiwaTugOfWarSplitSlider({
  leftLabel = '放飞整活',
  rightLabel = '严谨搬砖',
  defaultRatio = 62,
  className,
}: {
  leftLabel?: string;
  rightLabel?: string;
  defaultRatio?: number;
  className?: string;
}) {
  const [ratio, setRatio] = useState(defaultRatio);
  // Shift the tug-of-war pair horizontally based on who is winning!
  const offsetPx = ((50 - ratio) / 50) * 32;

  return (
    <div className={cn('w-full max-w-md flex flex-col items-center gap-2 select-none', className)}>
      <div className="w-full flex justify-between text-xs font-black text-[#4A3510]">
        <span className="px-2.5 py-0.5 rounded-full bg-[#FFE484]">
          👈 {leftLabel} {ratio}%
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-[#E6F8EE] text-[#1D5E3C]">
          {100 - ratio}% {rightLabel} 👉
        </span>
      </div>
      <div className="relative w-full h-36 flex items-center justify-center overflow-hidden">
        <img
          src="/assets/ui-tug-of-war.png"
          alt="Two Naiwas Tug of War"
          style={{ transform: `translateX(${offsetPx}px)` }}
          className="h-36 w-auto object-contain transition-transform duration-100 drop-shadow-[0_10px_18px_rgba(165,105,10,0.28)]"
        />
        <input
          type="range"
          min={10}
          max={90}
          value={100 - ratio}
          onChange={(e) => setRatio(100 - Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
    </div>
  );
}

/** 6. NaiwaABVoteTug — 左右奶娃实时拔河 PK 投票台 */
export function NaiwaABVoteTug({ className }: { className?: string }) {
  const [leftVotes, setLeftVotes] = useState(54);
  const [rightVotes, setRightVotes] = useState(46);
  const total = leftVotes + rightVotes || 1;
  const pctL = Math.round((leftVotes / total) * 100);

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none w-full max-w-sm', className)}>
      <img
        src="/assets/ui-tug-of-war.png"
        alt=""
        style={{ transform: `translateX(${(50 - pctL) * 0.5}px)` }}
        className="h-28 w-auto object-contain transition-transform"
      />
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            playMoltSfx('stomp');
            setLeftVotes((v) => v + 5);
          }}
          className="px-3 py-1 rounded-full bg-[#FFE484] text-xs font-black text-[#4A3208] cursor-pointer active:scale-95"
        >
          帮左娃拽一把 ({pctL}%)
        </button>
        <button
          type="button"
          onClick={() => {
            playMoltSfx('stomp');
            setRightVotes((v) => v + 5);
          }}
          className="px-3 py-1 rounded-full bg-[#D2F2E0] text-xs font-black text-[#1D5E3C] cursor-pointer active:scale-95"
        >
          帮右娃拽一把 ({100 - pctL}%)
        </button>
      </div>
    </div>
  );
}

/** 7. NaiwaSplitsDualRangeSlider — 双脚左右大劈叉 [Min, Max] 双滑块区间选择器 */
export function NaiwaSplitsDualRangeSlider({
  defaultRange = [20, 82],
  className,
}: {
  defaultRange?: [number, number];
  className?: string;
}) {
  const [minV, setMinV] = useState(defaultRange[0]);
  const [maxV, setMaxV] = useState(defaultRange[1]);

  return (
    <div className={cn('w-full max-w-md space-y-2 select-none', className)}>
      <div className="flex justify-between text-xs font-black text-[#4A3510]">
        <span>🦵 双腿劈叉价格/区间跨度</span>
        <span className="px-2.5 py-0.5 rounded-full bg-[#FFF0B8]">
          左脚 {minV}% — 右脚 {maxV}%（胯宽 {maxV - minV}%）
        </span>
      </div>
      <div className="relative h-14 flex items-center px-4">
        <div className="w-full h-3.5 rounded-full bg-[#F3E2B8] shadow-inner relative">
          {/* Stretchy golden split legs bar */}
          <div
            style={{ left: `${minV}%`, width: `${Math.max(4, maxV - minV)}%` }}
            className="absolute top-0 h-full rounded-full bg-gradient-to-r from-[#F59E0B] via-[#FFC629] to-[#F59E0B]"
          />
        </div>
        {/* Left Coal Foot Thumb */}
        <img
          src="/assets/ui-foot-kick.png"
          alt="Min Foot"
          style={{ left: `calc(${minV}% - 18px)` }}
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 w-12 h-8 object-contain scale-x-[-1] drop-shadow"
        />
        {/* Right Coal Foot Thumb */}
        <img
          src="/assets/ui-foot-kick.png"
          alt="Max Foot"
          style={{ left: `calc(${maxV}% - 18px)` }}
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 w-12 h-8 object-contain drop-shadow"
        />
        <input
          type="range"
          min={0}
          max={100}
          value={minV}
          onChange={(e) => setMinV(Math.min(maxV - 8, Number(e.target.value)))}
          className="absolute inset-x-0 top-0 h-1/2 opacity-0 cursor-ew-resize"
        />
        <input
          type="range"
          min={0}
          max={100}
          value={maxV}
          onChange={(e) => setMaxV(Math.max(minV + 8, Number(e.target.value)))}
          className="absolute inset-x-0 bottom-0 h-1/2 opacity-0 cursor-ew-resize"
        />
      </div>
    </div>
  );
}

/** 8. NaiwaFootprintStepTracker — 挖煤泥脚印一步一脚印流程条 */
export function NaiwaFootprintStepTracker({
  steps = ['领铲子', '下矿挖煤', '洗白肚皮', '打卡下班'],
  className,
}: {
  steps?: string[];
  className?: string;
}) {
  const [cur, setCur] = useState(2);

  return (
    <div className={cn('flex flex-wrap items-center justify-center gap-3 select-none', className)}>
      {steps.map((s, idx) => {
        const done = idx <= cur;
        return (
          <button
            key={s}
            type="button"
            onClick={() => {
              playMoltSfx('stomp');
              setCur(idx);
            }}
            className={cn(
              'flex flex-col items-center gap-1 p-2 rounded-2xl cursor-pointer transition-all',
              done ? 'opacity-100 scale-105' : 'opacity-40 hover:opacity-70'
            )}
          >
            <img
              src="/assets/ui-frame-foot.png"
              alt=""
              className={cn('w-8 h-10 object-contain', idx % 2 === 1 && 'scale-x-[-1]')}
            />
            <span className="text-[11px] font-black text-[#4A3510]">{s}</span>
          </button>
        );
      })}
    </div>
  );
}

/** 9. NaiwaScratchItchRefresh — 挖煤小爪挠肚皮痒痒刷新触发器 */
export function NaiwaScratchItchRefresh({
  onRefresh,
  className,
}: {
  onRefresh?: () => void;
  className?: string;
}) {
  const [scratching, setScratching] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        playMoltSfx('laugh');
        setScratching(true);
        onRefresh?.();
        setTimeout(() => setScratching(false), 800);
      }}
      className={cn(
        'inline-flex items-center gap-3 p-2.5 pr-4 rounded-full bg-[#FFFDF8] border-2 border-[#ECCB74] cursor-pointer select-none',
        scratching && 'animate-molt-wiggle bg-[#FFF4C8]',
        className
      )}
    >
      <img src="/assets/ui-five-finger-palm.png" alt="" className="w-10 h-12 object-contain" />
      <span className="text-xs font-black text-[#4A3510]">
        {scratching ? '🤣 哈哈哈哈好痒！数据已挠出新列表！' : '🐾 挠两下痒痒刷新Feed'}
      </span>
    </button>
  );
}

/** 10. NaiwaArmpitThermometer — 夹咯吱窝体温计服务器发热指示器 */
export function NaiwaArmpitThermometer({
  celsius = 38.8,
  className,
}: {
  celsius?: number;
  className?: string;
}) {
  const [temp, setTemp] = useState(celsius);
  const fever = temp >= 38.0;

  return (
    <div
      onClick={() => {
        playMoltSfx('pop');
        setTemp((t) => (t >= 41 ? 36.5 : Number((t + 1.2).toFixed(1))));
      }}
      className={cn('inline-flex items-center gap-3 p-3 rounded-[28px] bg-[#FFFDF8] border-2 border-[#ECCB74] cursor-pointer select-none', className)}
    >
      <div className="relative w-16 h-16 shrink-0">
        <img src="/assets/ui-bicep-flex.png" alt="" className="w-full h-full object-contain" />
        {/* Thermometer sticking out from under the armpit! */}
        <span className="pointer-events-none absolute left-[18%] top-[46%] w-8 h-1.5 -rotate-45 rounded-full bg-white border border-slate-400 flex items-center justify-end overflow-hidden">
          <span className={cn('h-full w-3/4', fever ? 'bg-[#E04F4F]' : 'bg-[#3B9B6C]')} />
        </span>
      </div>
      <div>
        <div className={cn('text-xs font-black', fever ? 'text-[#B91C1C]' : 'text-[#4A3510]')}>
          🌡️ 咯吱窝夹表测温：{temp}°C {fever ? '（服务器发高烧啦！）' : '（体温正常）'}
        </div>
        <div className="text-[10px] font-bold text-[#8C6D3F]">点击换一边咯吱窝重测</div>
      </div>
    </div>
  );
}

/** 11. NaiwaFingerSnapUndo — 挖煤手打响指灭霸式撤回键 */
export function NaiwaFingerSnapUndo({ className }: { className?: string }) {
  const [undone, setUndone] = useState(0);

  return (
    <button
      type="button"
      onClick={() => {
        playMoltSfx('pop');
        setUndone((u) => u + 1);
      }}
      className={cn(
        'inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-b from-[#FFE57F] to-[#FFA800] text-[#4A3208] border border-[#E08900] shadow-[0_3.5px_0_0_#C97D00] active:translate-y-0.5 cursor-pointer select-none',
        className
      )}
    >
      <img src="/assets/ui-five-finger-palm.png" alt="" className="w-6 h-8 object-contain" />
      <span className="text-xs font-black">
        🫰 啪！打响指撤回 {undone > 0 ? `(已撤 ${undone} 步)` : '(⌘Z)'}
      </span>
    </button>
  );
}

/** 12. NaiwaToeKickCounter — 颠球式挖煤飞脚点赞踢高器 */
export function NaiwaToeKickCounter({ className }: { className?: string }) {
  const [kicks, setKicks] = useState(88);
  const [air, setAir] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        playMoltSfx('stomp');
        setKicks((k) => k + 1);
        setAir(true);
        setTimeout(() => setAir(false), 220);
      }}
      className={cn('inline-flex items-center gap-2 p-2 pr-4 rounded-full bg-[#FFFDF8] border-2 border-[#ECCB74] cursor-pointer select-none', className)}
    >
      <img
        src="/assets/ui-foot-kick.png"
        alt=""
        className={cn('w-14 h-7 object-contain transition-transform', air && '-rotate-12 -translate-y-1')}
      />
      <span
        className={cn(
          'px-2.5 py-0.5 rounded-full bg-[#FFE484] text-xs font-black text-[#4A3208] transition-transform',
          air && '-translate-y-3 scale-110'
        )}
      >
        ⚽ 颠起 {kicks} 脚
      </span>
    </button>
  );
}

/** 13. NaiwaClapApplauseButton — 两只挖煤黑手对拍啪啪鼓掌器 */
export function NaiwaClapApplauseButton({ className }: { className?: string }) {
  const [claps, setClaps] = useState(12);
  const [clapping, setClapping] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        playMoltSfx('splat');
        setClaps((c) => c + 1);
        setClapping(true);
        setTimeout(() => setClapping(false), 160);
      }}
      className={cn('inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFDF8] border-2 border-[#ECCB74] cursor-pointer select-none', className)}
    >
      <span className="inline-flex items-center">
        <img
          src="/assets/ui-five-finger-palm.png"
          alt=""
          className={cn('w-7 h-9 object-contain -rotate-12 transition-transform', clapping && 'translate-x-2 rotate-0')}
        />
        <img
          src="/assets/ui-five-finger-palm.png"
          alt=""
          className={cn('w-7 h-9 object-contain scale-x-[-1] rotate-12 -ml-2 transition-transform', clapping && '-translate-x-2 rotate-0')}
        />
      </span>
      <span className="text-xs font-black text-[#4A3510]">啪啪鼓掌 ×{claps}</span>
    </button>
  );
}

/** 14. NaiwaRockPaperPaw — 挖煤小手石头剪刀布随机甩锅器 */
export function NaiwaRockPaperPaw({ className }: { className?: string }) {
  const MOVES = [
    { name: '五指大布（你去修 Bug）', img: '/assets/ui-five-finger-palm.png' },
    { name: '麒麟铁拳（强推上线！）', img: '/assets/ui-bicep-flex.png' },
    { name: '飞起一脚（踢给后端）', img: '/assets/ui-foot-kick.png' },
  ];
  const [pick, setPick] = useState(0);

  return (
    <button
      type="button"
      onClick={() => {
        playMoltSfx('boing');
        setPick((p) => (p + 1 + Math.floor(Math.random() * 2)) % MOVES.length);
      }}
      className={cn('inline-flex items-center gap-3 p-2.5 pr-4 rounded-3xl bg-[#FFFDF8] border-2 border-[#ECCB74] cursor-pointer select-none text-left', className)}
    >
      <img src={MOVES[pick].img} alt="" className="w-12 h-12 object-contain" />
      <div>
        <div className="text-xs font-black text-[#4A3510]">🎲 挖煤猜拳甩锅：{MOVES[pick].name}</div>
        <div className="text-[10px] font-bold text-[#8C6D3F]">点击重新出爪抽签</div>
      </div>
    </button>
  );
}

/** 15. NaiwaLongArmGrabberDrawer — 两米长黄胳膊从顶梁垂下来端公告板 */
export function NaiwaLongArmGrabberDrawer({
  notice = '📢 奶娃用两米长手端着这条置顶公告不撒手！',
  className,
}: {
  notice?: string;
  className?: string;
}) {
  const [pulled, setPulled] = useState(false);

  return (
    <div className={cn('inline-flex flex-col items-center select-none', className)}>
      <button
        type="button"
        onClick={() => {
          playMoltSfx('jaw');
          setPulled((p) => !p);
        }}
        className="px-4 py-1.5 rounded-full bg-[#4A3510] text-[#FFF8E3] text-xs font-black cursor-pointer"
      >
        {pulled ? '缩回两米细长手臂 ▲' : '拽下两米长臂公告板 ▼'}
      </button>
      {pulled && (
        <div className="relative w-56 animate-molt-pop">
          <img src="/assets/ui-longarm-frame.png" alt="" className="w-full h-auto block" />
          <div className="absolute left-[10%] right-[10%] top-[67%] bottom-[6%] flex items-center justify-center text-center p-2 text-xs font-black text-[#4A3510]">
            {notice}
          </div>
        </div>
      )}
    </div>
  );
}
