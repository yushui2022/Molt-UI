import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { playMoltSfx } from './sfx';

/* ============================================================================
 * MODULE 5: O-RING BODY, BACKBEND ARCH, 3-PANCAKE STACK & SPRING ACROBATICS (15)
 * ========================================================================== */

/** 1. NaiwaDonutRingProgress — 弯腰首尾抱脚 O 型肉身甜甜圈环形进度图 */
export function NaiwaDonutRingProgress({
  value = 84,
  label = '达标率',
  className,
}: {
  value?: number;
  label?: string;
  className?: string;
}) {
  const [pct, setPct] = useState(value);
  const r = 49;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;

  return (
    <div
      onClick={() => {
        playMoltSfx('boing');
        setPct((p) => (p >= 100 ? 25 : Math.min(100, p + 15)));
      }}
      className={cn('inline-flex flex-col items-center gap-1.5 cursor-pointer select-none', className)}
      title="点击弯成甜甜圈的奶娃增加环形进度！"
    >
      <div className="relative w-44 h-44 flex items-center justify-center">
        <img
          src="/assets/ui-donut-ring-body.png"
          alt="O-Ring Donut Naiwa Body"
          className="w-full h-full object-contain block pointer-events-none drop-shadow-[0_12px_20px_rgba(165,105,10,0.28)]"
        />
        {/* SVG Progress Ring hugging the exact circular center opening of Naiwa's curved body */}
        <svg viewBox="0 0 120 120" className="pointer-events-none absolute inset-0 w-full h-full -rotate-90">
          <circle
            cx="60"
            cy="61"
            r={r}
            fill="none"
            stroke="#3B9B6C"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
        </svg>
        {/* KPI readout right inside the hollow body ring hole! */}
        <div className="absolute flex flex-col items-center justify-center text-center mt-1">
          <span className="text-xl font-black text-[#4A3510] leading-none">{pct}%</span>
          <span className="text-[10px] font-bold text-[#8C6D3F] mt-0.5">{label}</span>
        </div>
      </div>
    </div>
  );
}

/** 2. NaiwaBodyRingAvatar — 奶娃弯腰用自己肉身当圆形头像相框 */
export function NaiwaBodyRingAvatar({
  src = '/assets/naiwa-scholar.png',
  name = 'Orlando · 首席揉肚官',
  className,
}: {
  src?: string;
  name?: string;
  className?: string;
}) {
  return (
    <div className={cn('inline-flex flex-col items-center gap-1.5 select-none', className)}>
      <div className="relative w-36 h-36 flex items-center justify-center">
        {/* Avatar seated behind the hollow center hole of Naiwa's O-ring body! */}
        <div className="w-[54%] h-[54%] rounded-full overflow-hidden bg-[#FFF6D8] flex items-center justify-center mt-1">
          <img src={src} alt={name} className="w-full h-full object-contain p-1" />
        </div>
        <img
          src="/assets/ui-donut-ring-body.png"
          alt="Body Ring Frame"
          className="pointer-events-none absolute inset-0 w-full h-full object-contain drop-shadow"
        />
      </div>
      <span className="text-xs font-black text-[#4A3510]">{name}</span>
    </div>
  );
}

/** 3. NaiwaPortalDropRing — 往奶娃弯腰形成的肉身圆环里投篮传文件 */
export function NaiwaPortalDropRing({ className }: { className?: string }) {
  const [shots, setShots] = useState(3);

  return (
    <button
      type="button"
      onClick={() => {
        playMoltSfx('chomp');
        setShots((s) => s + 1);
      }}
      className={cn('group relative w-40 h-40 flex items-center justify-center cursor-pointer select-none focus:outline-none', className)}
    >
      <img
        src="/assets/ui-donut-ring-body.png"
        alt=""
        className="w-full h-full object-contain group-hover:scale-105 transition-transform drop-shadow"
      />
      <span className="absolute px-2 py-1 rounded-full bg-[#FFFDF8]/90 text-[10px] font-black text-[#4A3510] shadow">
        🏀 穿环投递 ×{shots}
      </span>
    </button>
  );
}

/** 4. NaiwaBackbendSpeedometer — 体操下腰 180° 拱桥延迟码表 */
export function NaiwaBackbendSpeedometer({
  ms = 42,
  className,
}: {
  ms?: number;
  className?: string;
}) {
  const [ping, setPing] = useState(ms);
  const angle = -80 + Math.min(100, ping / 3) * 1.6; // -80deg .. +80deg

  return (
    <div
      onClick={() => {
        playMoltSfx('boing');
        setPing((p) => (p > 240 ? 18 : p + 65));
      }}
      className={cn('inline-flex flex-col items-center gap-1.5 cursor-pointer select-none', className)}
      title="点击测试奶娃老腰能撑住多少毫秒延迟！"
    >
      <div className="relative w-56 h-36 flex items-end justify-center">
        <img
          src="/assets/ui-backbend-arch.png"
          alt="Backbend Arch Gauge"
          className="w-full h-full object-contain block pointer-events-none drop-shadow-[0_10px_18px_rgba(165,105,10,0.28)]"
        />
        {/* Gauge needle pivoting from under the arched belly! */}
        <div
          style={{ transform: `rotate(${angle}deg)` }}
          className="pointer-events-none absolute bottom-5 w-1.5 h-20 origin-bottom rounded-full bg-[#D9381E] transition-transform duration-300 shadow"
        />
        <span className="absolute bottom-2 px-2.5 py-0.5 rounded-full bg-[#4A3510] text-[#FFF8E3] text-[11px] font-mono font-black">
          {ping} ms
        </span>
      </div>
      <span className="text-xs font-black text-[#4A3510]">
        🤸 下腰拱桥码表 {ping > 180 ? '（延迟太高老腰快折了！）' : '（柔韧低延迟）'}
      </span>
    </div>
  );
}

/** 5. NaiwaBridgeRouteSwitch — 下腰搭人桥跨机房隧道连通开关 */
export function NaiwaBridgeRouteSwitch({ className }: { className?: string }) {
  const [bridged, setBridged] = useState(true);

  return (
    <button
      type="button"
      onClick={() => {
        playMoltSfx(bridged ? 'splat' : 'boing');
        setBridged((b) => !b);
      }}
      className={cn('inline-flex flex-col items-center gap-1.5 p-3 rounded-[28px] bg-[#FFFDF8] border-2 border-[#ECCB74] cursor-pointer select-none', className)}
    >
      <div className="flex items-end gap-2">
        <span className="px-2 py-0.5 rounded bg-[#FFF0B8] text-[10px] font-mono font-black">Local</span>
        <img
          src={bridged ? '/assets/ui-backbend-arch.png' : '/assets/ui-pancake-splat.png'}
          alt=""
          className="w-32 h-20 object-contain transition-all"
        />
        <span className="px-2 py-0.5 rounded bg-[#E6F8EE] text-[#1D5E3C] text-[10px] font-mono font-black">Prod</span>
      </div>
      <span className="text-xs font-black text-[#4A3510]">
        {bridged ? '🌉 奶娃下腰搭桥连通中（数据包从肚皮滚过）' : '💥 腰塌了！隧道已断开趴窝'}
      </span>
    </button>
  );
}

/** 6. NaiwaPancakeStackMenu — 三只压扁奶娃叠罗汉「真·汉堡菜单按钮」 */
export function NaiwaPancakeStackMenu({
  items = ['🏠 返回奶窝首页', '🧩 178 个肉身组件', '💿 叛变去千禧年'],
  className,
}: {
  items?: string[];
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn('relative inline-flex flex-col items-center select-none', open && 'z-40', className)}>
      <button
        type="button"
        onClick={() => {
          playMoltSfx('splat');
          setOpen((o) => !o);
        }}
        className="group relative w-28 h-24 cursor-pointer focus:outline-none"
        title="谁说汉堡按钮只能画三条横线？这是三只被压扁叠在一起的奶娃！"
      >
        <img
          src="/assets/ui-pancake-stack.png"
          alt="3-Pancake Naiwa Hamburger Menu"
          className={cn(
            'w-full h-full object-contain drop-shadow-[0_10px_16px_rgba(165,105,10,0.28)] transition-transform duration-150',
            open ? 'scale-y-90 scale-x-105' : 'group-hover:scale-105'
          )}
        />
      </button>
      <span className="text-[11px] font-black text-[#4A3510]">🍔 三层肉饼汉堡菜单（点我）</span>

      {open && (
        <div className="absolute top-full mt-2 w-52 p-2 rounded-[24px] bg-[#FFFDF8] border-2 border-[#ECCB74] shadow-xl z-50 space-y-1 animate-molt-pop">
          {items.map((it) => (
            <button
              key={it}
              type="button"
              onClick={() => {
                playMoltSfx('pop');
                setOpen(false);
              }}
              className="w-full px-3 py-2 rounded-xl text-left text-xs font-black text-[#4A3510] hover:bg-[#FFE57F] cursor-pointer"
            >
              {it}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** 7. NaiwaPancakeLayerPicker — 三层压扁肉饼 Z-Index 图层选择器 */
export function NaiwaPancakeLayerPicker({ className }: { className?: string }) {
  const LAYERS = ['顶层肉饼 (z-50 浮层)', '夹心肉饼 (z-20 内容)', '垫底肉饼 (z-0 背景)'];
  const [layer, setLayer] = useState(0);

  return (
    <div className={cn('inline-flex items-center gap-3.5 select-none', className)}>
      <div className="relative w-28 h-28">
        <img src="/assets/ui-pancake-stack.png" alt="" className="w-full h-full object-contain pointer-events-none" />
        {[0, 1, 2].map((idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              playMoltSfx('splat');
              setLayer(idx);
            }}
            style={{ top: `${12 + idx * 26}%` }}
            className={cn(
              'absolute inset-x-2 h-[25%] rounded-full cursor-pointer transition-all',
              layer === idx ? 'ring-2 ring-[#D9381E] bg-[#FFE57F]/25' : 'hover:bg-white/20'
            )}
            aria-label={LAYERS[idx]}
          />
        ))}
      </div>
      <div className="text-xs font-black text-[#4A3510]">
        <div>当前选中肉饼层：</div>
        <div className="text-[#D97706] mt-0.5">{LAYERS[layer]}</div>
      </div>
    </div>
  );
}

/** 8. NaiwaSlinkySpringBackToTop — 螺旋弹簧腰压缩弹射回顶器 */
export function NaiwaSlinkySpringBackToTop({ className }: { className?: string }) {
  const [compressed, setCompressed] = useState(false);

  const launch = () => {
    setCompressed(true);
    playMoltSfx('boing');
    setTimeout(() => {
      setCompressed(false);
      window.scrollTo?.({ top: 0, behavior: 'smooth' });
    }, 220);
  };

  return (
    <button
      type="button"
      onPointerDown={() => setCompressed(true)}
      onClick={launch}
      className={cn('inline-flex flex-col items-center gap-1 cursor-pointer select-none focus:outline-none group', className)}
    >
      <img
        src="/assets/ui-spring-torso.png"
        alt="Spring Torso Rocket"
        className={cn(
          'w-24 h-36 object-contain origin-bottom transition-transform duration-200 drop-shadow',
          compressed ? 'scale-y-[0.58] scale-x-[1.16]' : 'group-hover:-translate-y-1'
        )}
      />
      <span className="px-3 py-0.5 rounded-full bg-[#FFE484] text-[11px] font-black text-[#4A3208]">
        🌀 踩扁弹簧腰弹回页顶 ↑
      </span>
    </button>
  );
}

/** 9. NaiwaSpringAccordionList — 弹簧腰拉伸展开详情器 */
export function NaiwaSpringAccordionList({ className }: { className?: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={cn('inline-flex items-center gap-3 p-3 rounded-[28px] bg-[#FFFDF8] border-2 border-[#ECCB74] select-none', className)}>
      <img
        src="/assets/ui-spring-torso.png"
        alt=""
        onClick={() => {
          playMoltSfx('boing');
          setExpanded((e) => !e);
        }}
        className={cn(
          'w-16 object-contain cursor-pointer transition-all duration-200',
          expanded ? 'h-32 scale-y-110' : 'h-20 scale-y-75'
        )}
      />
      <div>
        <button
          type="button"
          onClick={() => {
            playMoltSfx('boing');
            setExpanded((e) => !e);
          }}
          className="text-xs font-black text-[#4A3510] cursor-pointer"
        >
          {expanded ? '🔽 弹簧腰已扯长展开：' : '▶️ 点此拉长弹簧腰看详情'}
        </button>
        {expanded && (
          <p className="text-[11px] font-bold text-[#7A5B2E] mt-1 max-w-[200px] animate-molt-pop">
            腰部由 4 圈高弹力 3D 蛋黄软胶盘成，再长的列表也能弹回来！
          </p>
        )}
      </div>
    </div>
  );
}

/** 10. NaiwaHandstandSortToggle — 正立升序 ASC ↔ 倒立劈叉降序 DESC 排序键 */
export function NaiwaHandstandSortToggle({
  desc: controlled,
  onChange,
  className,
}: {
  desc?: boolean;
  onChange?: (desc: boolean) => void;
  className?: string;
}) {
  const [internal, setInternal] = useState(true);
  const desc = controlled ?? internal;

  return (
    <button
      type="button"
      onClick={() => {
        playMoltSfx('split');
        setInternal(!desc);
        onChange?.(!desc);
      }}
      className={cn('inline-flex items-center gap-3 p-2.5 pr-4 rounded-3xl bg-[#FFFDF8] border-2 border-[#ECCB74] cursor-pointer select-none', className)}
    >
      <img
        src={desc ? '/assets/ui-handstand-v.png' : '/assets/naiwa-stare.png'}
        alt="Handstand Sort"
        className="w-16 h-16 object-contain transition-all duration-200"
      />
      <div className="text-left">
        <div className="text-xs font-black text-[#4A3510]">
          {desc ? '🤸 倒立大劈叉降序 (DESC ↓)' : '🧍 乖乖正立升序 (ASC ↑)'}
        </div>
        <div className="text-[10px] font-bold text-[#8C6D3F]">点击让奶娃翻跟头切换表格排序</div>
      </div>
    </button>
  );
}

/** 11. NaiwaVLegsDivider — 倒立大劈叉 V 字章节分割线 */
export function NaiwaVLegsDivider({
  label = '倒立分界线',
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn('w-full flex items-center gap-3 select-none', className)}>
      <div className="flex-1 h-1 rounded-full bg-gradient-to-r from-transparent to-[#ECCB74]" />
      <div className="flex flex-col items-center">
        <img src="/assets/ui-handstand-v.png" alt="" className="w-14 h-16 object-contain" />
        <span className="text-[10px] font-black text-[#8C6D3F] -mt-1">{label}</span>
      </div>
      <div className="flex-1 h-1 rounded-full bg-gradient-to-l from-transparent to-[#ECCB74]" />
    </div>
  );
}

/** 12. NaiwaPaperDollStepper — 手拉手剪纸人链串联步骤条 */
export function NaiwaPaperDollStepper({
  steps = ['拉手立项', '拉手开发', '拉手联调', '拉手上线'],
  className,
}: {
  steps?: string[];
  className?: string;
}) {
  const [cur, setCur] = useState(2);

  return (
    <div className={cn('inline-flex items-center overflow-x-auto py-2 select-none', className)}>
      {steps.map((s, idx) => {
        const active = idx <= cur;
        return (
          <button
            key={s}
            type="button"
            onClick={() => {
              playMoltSfx('duang');
              setCur(idx);
            }}
            className={cn(
              'relative flex flex-col items-center w-28 shrink-0 cursor-pointer transition-all focus:outline-none',
              idx > 0 && '-ml-3',
              active ? 'opacity-100 scale-105 z-20' : 'opacity-45 grayscale-[30%] z-10'
            )}
          >
            <img src="/assets/ui-paper-doll-link.png" alt="" className="w-full h-16 object-contain" />
            <span className="pointer-events-none absolute top-[40%] px-1.5 py-0.2 rounded-full bg-white/90 text-[9px] font-black text-[#4A3208]">
              {idx + 1}
            </span>
            <span className="text-[10px] font-black text-[#4A3510] mt-0.5">{s}</span>
          </button>
        );
      })}
    </div>
  );
}

/** 13. NaiwaPaperDollBreadcrumb — 手拉手人链肚皮面包屑导航 */
export function NaiwaPaperDollBreadcrumb({
  crumbs = ['首页', '肉身组件', '体操系'],
  className,
}: {
  crumbs?: string[];
  className?: string;
}) {
  return (
    <div className={cn('inline-flex items-center select-none', className)}>
      {crumbs.map((c, i) => (
        <div key={c} className={cn('relative w-24 flex flex-col items-center', i > 0 && '-ml-2.5')}>
          <img src="/assets/ui-paper-doll-link.png" alt="" className="w-full h-14 object-contain" />
          <span
            className={cn(
              'absolute top-[36%] px-1.5 rounded-full text-[9px] font-black',
              i === crumbs.length - 1 ? 'bg-[#FFC629] text-[#4A3208]' : 'bg-white/85 text-[#6E5023]'
            )}
          >
            {c}
          </span>
        </div>
      ))}
    </div>
  );
}

/** 14. NaiwaTotemPoleBarChart — 踩脑门叠罗汉活体柱状对比图 */
export function NaiwaTotemPoleBarChart({
  bars = [
    { label: 'Q1', count: 1 },
    { label: 'Q2', count: 2 },
    { label: 'Q3', count: 3 },
    { label: 'Q4', count: 4 },
  ],
  className,
}: {
  bars?: { label: string; count: number }[];
  className?: string;
}) {
  return (
    <div className={cn('inline-flex items-end gap-5 pt-4 px-4 pb-2 rounded-3xl bg-[#FFFDF8] border-2 border-[#ECCB74] select-none', className)}>
      {bars.map((b) => (
        <div key={b.label} className="flex flex-col items-center">
          <div className="flex flex-col-reverse items-center">
            {Array.from({ length: b.count }, (_, idx) => (
              <img
                key={idx}
                src="/assets/ui-otp-naiwa.png"
                alt=""
                className={cn('w-10 h-12 object-contain', idx > 0 && '-mb-2.5')}
              />
            ))}
          </div>
          <span className="mt-1 text-[11px] font-black text-[#4A3510]">
            {b.label} ({b.count}只)
          </span>
        </div>
      ))}
    </div>
  );
}

/** 15. NaiwaWheelbarrowTransfer — 手拉手人桥左右穿梭分配器 */
export function NaiwaWheelbarrowTransfer({ className }: { className?: string }) {
  const [left, setLeft] = useState(['按钮', '滑块']);
  const [right, setRight] = useState(['屁股键', '牙琴']);

  const moveRight = (item: string) => {
    playMoltSfx('pop');
    setLeft((p) => p.filter((x) => x !== item));
    setRight((p) => [...p, item]);
  };
  const moveLeft = (item: string) => {
    playMoltSfx('pop');
    setRight((p) => p.filter((x) => x !== item));
    setLeft((p) => [...p, item]);
  };

  return (
    <div className={cn('inline-flex items-center gap-2 select-none', className)}>
      <div className="p-2.5 rounded-2xl bg-[#FFFDF8] border-2 border-[#ECCB74] min-w-[88px] space-y-1">
        <div className="text-[10px] font-black opacity-60">待蜕皮池</div>
        {left.map((it) => (
          <button
            key={it}
            type="button"
            onClick={() => moveRight(it)}
            className="block w-full px-2 py-0.5 rounded-full bg-[#FFF0B8] text-[10px] font-black cursor-pointer"
          >
            {it} →
          </button>
        ))}
      </div>
      <img src="/assets/ui-paper-doll-link.png" alt="Bridge" className="w-20 h-14 object-contain shrink-0" />
      <div className="p-2.5 rounded-2xl bg-[#E8F8EE] border-2 border-[#82CFA8] min-w-[88px] space-y-1">
        <div className="text-[10px] font-black text-[#1D5E3C]">已上身池</div>
        {right.map((it) => (
          <button
            key={it}
            type="button"
            onClick={() => moveLeft(it)}
            className="block w-full px-2 py-0.5 rounded-full bg-white text-[10px] font-black text-[#1D5E3C] cursor-pointer"
          >
            ← {it}
          </button>
        ))}
      </div>
    </div>
  );
}
