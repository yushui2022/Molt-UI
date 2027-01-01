import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { playMoltSfx } from './sfx';

/* ============================================================================
 * MODULE 2: EYEBALL SOCKETS, PUPIL DIALS & OCULAR CONTROLS (15 COMPONENTS)
 * Sprite /assets/ui-blank-eyeballs.png (420x409):
 *   Left Green Eyeball Center:  (25.6%, 46.2%), Diameter ~22%
 *   Right Green Eyeball Center: (74.1%, 46.2%), Diameter ~22%
 * ========================================================================== */

function BlankEyeballFace({
  leftSocket,
  rightSocket,
  mouthOverlay,
  size = 'w-44 h-44',
  className,
}: {
  leftSocket: React.ReactNode;
  rightSocket: React.ReactNode;
  mouthOverlay?: React.ReactNode;
  size?: string;
  className?: string;
}) {
  return (
    <div className={cn('relative select-none shrink-0', size, className)}>
      <img
        src="/assets/ui-blank-eyeballs.png"
        alt="3D Naiwa Eyeball Face"
        className="w-full h-full object-contain block pointer-events-none drop-shadow-[0_12px_20px_rgba(165,105,10,0.28)]"
      />
      {/* Left 3D Green Eyeball Socket */}
      <div className="absolute left-[14.6%] top-[35.2%] w-[22%] h-[22%] rounded-full overflow-hidden flex items-center justify-center">
        {leftSocket}
      </div>
      {/* Right 3D Green Eyeball Socket */}
      <div className="absolute left-[63.1%] top-[35.2%] w-[22%] h-[22%] rounded-full overflow-hidden flex items-center justify-center">
        {rightSocket}
      </div>
      {mouthOverlay}
    </div>
  );
}

/** 1. NaiwaCrossEyedSlider — 斗鸡眼 ↔ 外斜视双瞳对焦滑块 */
export function NaiwaCrossEyedSlider({
  value = 15,
  onChange,
  className,
}: {
  value?: number; // 0 = extreme cross-eyed, 50 = deadpan straight, 100 = extreme wall-eyed
  onChange?: (n: number) => void;
  className?: string;
}) {
  const [val, setVal] = useState(value);
  // Map 0..100 => offset -11px..+11px (left eye moves right when cross-eyed, right eye moves left!)
  const shift = ((val - 50) / 50) * 11;

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none', className)}>
      <BlankEyeballFace
        leftSocket={
          <span
            style={{ transform: `translateX(${-shift}px)` }}
            className="w-4 h-4 rounded-full bg-[#16120E] relative shadow"
          >
            <span className="absolute top-0.5 left-0.5 w-1.5 h-1.5 rounded-full bg-white" />
          </span>
        }
        rightSocket={
          <span
            style={{ transform: `translateX(${shift}px)` }}
            className="w-4 h-4 rounded-full bg-[#16120E] relative shadow"
          >
            <span className="absolute top-0.5 left-0.5 w-1.5 h-1.5 rounded-full bg-white" />
          </span>
        }
      />
      <input
        type="range"
        min={0}
        max={100}
        value={val}
        onChange={(e) => {
          const n = Number(e.target.value);
          setVal(n);
          onChange?.(n);
        }}
        className="w-44 accent-[#4FB383] cursor-ew-resize"
      />
      <span className="text-xs font-black text-[#4A3510]">
        👀 {val < 30 ? '极致斗鸡眼对焦中' : val > 70 ? '极致外斜视放空中' : '死鱼眼平视发呆'} ({val}%)
      </span>
    </div>
  );
}

/** 2. NaiwaEyeballClock — 左眼时针 · 右眼分针活体眼珠机械表 */
export function NaiwaEyeballClock({ className }: { className?: string }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hrDeg = ((now.getHours() % 12) + now.getMinutes() / 60) * 30;
  const minDeg = (now.getMinutes() + now.getSeconds() / 60) * 6;

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none', className)}>
      <BlankEyeballFace
        leftSocket={
          <div
            style={{ transform: `rotate(${hrDeg}deg)` }}
            className="relative w-full h-full flex items-center justify-center"
          >
            <span className="w-1.5 h-4 -mt-3 rounded-full bg-[#1A1410]" />
            <span className="absolute w-2.5 h-2.5 rounded-full bg-[#1A1410]" />
          </div>
        }
        rightSocket={
          <div
            style={{ transform: `rotate(${minDeg}deg)` }}
            className="relative w-full h-full flex items-center justify-center"
          >
            <span className="w-1 h-5 -mt-4 rounded-full bg-[#4A1C17]" />
            <span className="absolute w-2.5 h-2.5 rounded-full bg-[#1A1410]" />
          </div>
        }
      />
      <span className="text-xs font-black text-[#4A3510] font-mono">
        🕰️ 左眼时针 · 右眼分针：{now.toTimeString().slice(0, 8)}
      </span>
    </div>
  );
}

/** 3. NaiwaDualEyeJoystick — 按住眼眶直接拖眼珠 2D 摇杆控制器 */
export function NaiwaDualEyeJoystick({
  onChange,
  className,
}: {
  onChange?: (xy: { x: number; y: number }) => void;
  className?: string;
}) {
  const [xy, setXy] = useState({ x: 0, y: 0 });
  const boxRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const update = (clientX: number, clientY: number) => {
    const el = boxRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((clientX - (r.left + r.width / 2)) / (r.width / 2)) * 1.4));
    const ny = Math.max(-1, Math.min(1, ((clientY - (r.top + r.height / 2)) / (r.height / 2)) * 1.4));
    const rounded = { x: Number(nx.toFixed(2)), y: Number(ny.toFixed(2)) };
    setXy(rounded);
    onChange?.(rounded);
  };

  const pupil = (
    <span
      style={{ transform: `translate(${xy.x * 10}px, ${xy.y * 10}px)` }}
      className="w-4 h-4 rounded-full bg-[#16120E] relative shadow"
    >
      <span className="absolute top-0.5 left-0.5 w-1.5 h-1.5 rounded-full bg-white" />
    </span>
  );

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none', className)}>
      <div
        ref={boxRef}
        onPointerDown={(e) => {
          e.preventDefault();
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          update(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => dragging && update(e.clientX, e.clientY)}
        onPointerUp={() => {
          setDragging(false);
          playMoltSfx('pop');
        }}
        className="cursor-grab active:cursor-grabbing touch-none"
        title="按住脸盘任意方向拖动两颗黑眼珠摇杆！"
      >
        <BlankEyeballFace leftSocket={pupil} rightSocket={pupil} />
      </div>
      <span className="text-xs font-mono font-black text-[#4A3510]">
        🕹️ 眼珠 2D 摇杆 X:{xy.x} / Y:{xy.y}
      </span>
    </div>
  );
}

/** 4. NaiwaHypnoLoadingEyes — 双瞳蚊香催眠圈加载态 */
export function NaiwaHypnoLoadingEyes({
  label = '双瞳蚊香催眠推理中...',
  className,
}: {
  label?: string;
  className?: string;
}) {
  const spiral = (
    <svg viewBox="0 0 36 36" className="w-7 h-7 animate-spin" fill="none">
      <path
        d="M18 18c0-2 2-3 3.5-2s1.5 4-1 5.5-6.5 0-7.5-3.5 1-8.5 5.5-9.5 10.5 2 11.5 7.5-3 12.5-9.5 13.5"
        stroke="#1F1712"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );

  return (
    <div className={cn('inline-flex flex-col items-center gap-1.5 select-none', className)}>
      <BlankEyeballFace size="w-36 h-36" leftSocket={spiral} rightSocket={spiral} />
      <span className="text-xs font-black text-[#5C4014]">{label}</span>
    </div>
  );
}

/** 5. NaiwaEyeRollSelect — 翻白眼无语程度选择器 */
const ROLL_LEVELS = [
  { id: 'calm', label: '勉强能忍', y: 0 },
  { id: 'mild', label: '微翻白眼', y: -6 },
  { id: 'speechless', label: '无语望苍天', y: -11 },
  { id: 'ascended', label: '白眼翻到后脑勺', y: -17 },
];

export function NaiwaEyeRollSelect({ className }: { className?: string }) {
  const [idx, setIdx] = useState(2);
  const cur = ROLL_LEVELS[idx];
  const pupil = (
    <span
      style={{ transform: `translateY(${cur.y}px)` }}
      className="w-4 h-4 rounded-full bg-[#16120E] transition-transform duration-200"
    />
  );

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none', className)}>
      <div
        onClick={() => {
          playMoltSfx('pop');
          setIdx((i) => (i + 1) % ROLL_LEVELS.length);
        }}
        className="cursor-pointer"
        title="点击让奶娃继续往上翻白眼！"
      >
        <BlankEyeballFace size="w-36 h-36" leftSocket={pupil} rightSocket={pupil} />
      </div>
      <div className="flex flex-wrap justify-center gap-1">
        {ROLL_LEVELS.map((lv, i) => (
          <button
            key={lv.id}
            type="button"
            onClick={() => {
              playMoltSfx('pop');
              setIdx(i);
            }}
            className={cn(
              'px-2.5 py-0.5 rounded-full text-[11px] font-black cursor-pointer',
              i === idx ? 'bg-[#FFC629] text-[#4A3208]' : 'bg-[#FFFDF8] border border-[#EAD096] text-[#7A5B2E]'
            )}
          >
            {lv.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** 6. NaiwaPupilDilateSensitivity — 瞳孔地震放大/收缩 LLM Temperature 调节器 */
export function NaiwaPupilDilateSensitivity({
  temperature = 1.2,
  onChange,
  className,
}: {
  temperature?: number; // 0.0 .. 2.0
  onChange?: (t: number) => void;
  className?: string;
}) {
  const [temp, setTemp] = useState(temperature);
  const px = Math.round(5 + (temp / 2) * 19); // 5px pinpoint -> 24px giant boba pupil!
  const pupil = (
    <span
      style={{ width: `${px}px`, height: `${px}px` }}
      className={cn(
        'rounded-full bg-[#16120E] relative transition-all duration-100',
        temp > 1.5 && 'animate-molt-neck-tremor'
      )}
    >
      <span className="absolute top-[18%] left-[20%] w-[28%] h-[28%] rounded-full bg-white" />
    </span>
  );

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none', className)}>
      <BlankEyeballFace size="w-36 h-36" leftSocket={pupil} rightSocket={pupil} />
      <input
        type="range"
        min={0}
        max={200}
        value={Math.round(temp * 100)}
        onChange={(e) => {
          const next = Number(e.target.value) / 100;
          setTemp(next);
          onChange?.(next);
        }}
        className="w-40 accent-[#F59E0B] cursor-ew-resize"
      />
      <span className="text-xs font-black text-[#4A3510]">
        🌡️ 瞳孔发散度 (Temp = {temp.toFixed(1)}) {temp > 1.5 ? '· 瞳孔地震发疯中！' : ''}
      </span>
    </div>
  );
}

/** 7. NaiwaSlotMachineEyes — 双眼眶老虎机拉霸随机抽签器 */
const SYMBOLS = ['🍼', '💎', '🔥', '💩', '⚡'];

export function NaiwaSlotMachineEyes({ className }: { className?: string }) {
  const [pair, setPair] = useState<[string, string]>(['🍼', '🍼']);
  const [spinning, setSpinning] = useState(false);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    playMoltSfx('twist');
    let ticks = 0;
    const id = setInterval(() => {
      ticks += 1;
      const a = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
      const b = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
      setPair([a, b]);
      if (ticks >= 10) {
        clearInterval(id);
        setSpinning(false);
        playMoltSfx(a === b ? 'laugh' : 'pop');
      }
    }, 70);
  };

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none', className)}>
      <div onClick={spin} className="cursor-pointer group" title="点击摇动双眼老虎机！">
        <BlankEyeballFace
          size="w-36 h-36"
          leftSocket={<span className="text-base">{pair[0]}</span>}
          rightSocket={<span className="text-base">{pair[1]}</span>}
        />
      </div>
      <button
        type="button"
        onClick={spin}
        className="px-3.5 py-1 rounded-full bg-gradient-to-b from-[#FFE57F] to-[#FFA800] text-xs font-black text-[#4A3208] shadow-[0_2.5px_0_0_#D98600] cursor-pointer"
      >
        {spinning ? '眼珠狂转摇奖中...' : pair[0] === pair[1] ? `🎉 双眼暴击 ${pair[0]}${pair[1]}！再摇` : '🎰 拉霸摇一摇眼珠'}
      </button>
    </div>
  );
}

/** 8. NaiwaWinkPasswordReveal — 睁一只眼闭一只眼偷看密码框 */
export function NaiwaWinkPasswordReveal({
  defaultValue = 'naiwa_2tons_secret',
  className,
}: {
  defaultValue?: string;
  className?: string;
}) {
  const [pwd, setPwd] = useState(defaultValue);
  const [peeking, setPeeking] = useState(false);

  return (
    <div className={cn('inline-flex items-center gap-3 p-2.5 pr-4 rounded-[28px] bg-[#FFFDF8] border-2 border-[#ECCB74] select-none', className)}>
      <button
        type="button"
        onClick={() => {
          playMoltSfx('pop');
          setPeeking((p) => !p);
        }}
        className="cursor-pointer focus:outline-none"
        title="点击让奶娃睁开一只眼偷看密码"
      >
        <BlankEyeballFace
          size="w-16 h-16"
          leftSocket={<span className="w-4 h-0.5 rounded-full bg-[#3D2506]" />}
          rightSocket={
            peeking ? (
              <span className="w-2.5 h-2.5 rounded-full bg-[#16120E]" />
            ) : (
              <span className="w-4 h-0.5 rounded-full bg-[#3D2506]" />
            )
          }
        />
      </button>
      <div className="flex-1 min-w-0">
        <div className="text-[10px] font-black text-[#8C6D3F]">
          {peeking ? '😉 睁右眼偷看明文中（点脸闭眼）' : '😑 双眼紧闭保密中（点脸睁一只眼）'}
        </div>
        <input
          type={peeking ? 'text' : 'password'}
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
          className="w-full bg-transparent text-xs font-mono font-black text-[#4A3510] focus:outline-none mt-0.5"
        />
      </div>
    </div>
  );
}

/** 9. NaiwaThreeEyeTrafficLight — 三眼变异奶娃红黄绿集群信号灯 */
export function NaiwaThreeEyeTrafficLight({
  state: controlled,
  className,
}: {
  state?: 'green' | 'yellow' | 'red';
  className?: string;
}) {
  const order: ('green' | 'yellow' | 'red')[] = ['green', 'yellow', 'red'];
  const [idx, setIdx] = useState(0);
  const st = controlled ?? order[idx];

  return (
    <button
      type="button"
      onClick={() => {
        playMoltSfx('pop');
        setIdx((i) => (i + 1) % 3);
      }}
      className={cn(
        'inline-flex items-center gap-3 p-2.5 pr-4 rounded-full bg-[#FFFDF8] border-2 border-[#ECCB74] cursor-pointer select-none',
        className
      )}
    >
      <div className="relative w-14 h-14">
        <img src="/assets/ui-mutant-threeeye.png" alt="3-Eye Signal" className="w-full h-full object-contain" />
        <span
          className={cn(
            'absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white shadow',
            st === 'green' && 'bg-[#3B9B6C] shadow-[0_0_8px_#3B9B6C]',
            st === 'yellow' && 'bg-[#F59E0B] shadow-[0_0_8px_#F59E0B]',
            st === 'red' && 'bg-[#E04F4F] shadow-[0_0_8px_#E04F4F] animate-ping'
          )}
        />
      </div>
      <div className="text-left">
        <div className="text-xs font-black text-[#4A3510]">
          三眼信号头：{st === 'green' ? '🟢 三眼全绿通行' : st === 'yellow' ? '🟡 中眼黄灯预警' : '🔴 第三只眼爆红熔断'}
        </div>
        <div className="text-[10px] font-bold text-[#8C6D3F]">点击三眼奶娃切换服务网关灯态</div>
      </div>
    </button>
  );
}

/** 10. NaiwaStaringContestTimer — 死鱼眼对视挑战（鼠标一动你就输了） */
export function NaiwaStaringContestTimer({ className }: { className?: string }) {
  const [sec, setSec] = useState(0);
  const [lost, setLost] = useState(false);

  useEffect(() => {
    if (lost) return;
    const id = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [lost]);

  const pupil = <span className="w-3.5 h-3.5 rounded-full bg-[#16120E]" />;

  return (
    <div
      onMouseMove={() => {
        if (sec > 1 && !lost) {
          playMoltSfx('laugh');
          setLost(true);
        }
      }}
      className={cn(
        'inline-flex flex-col items-center gap-1.5 p-3 rounded-[28px] bg-[#FFFDF8] border-2 border-[#ECCB74] select-none',
        className
      )}
    >
      <BlankEyeballFace size="w-28 h-28" leftSocket={pupil} rightSocket={pupil} />
      <div className="text-xs font-black text-[#4A3510]">
        {lost ? `😂 你眨眼输啦！坚持了 ${sec} 秒` : `👁️ 死鱼眼对视已坚持 ${sec}s（别晃鼠标！）`}
      </div>
      {lost && (
        <button
          type="button"
          onClick={() => {
            setSec(0);
            setLost(false);
          }}
          className="px-3 py-0.5 rounded-full bg-[#FFE484] text-[11px] font-black text-[#4A3208] cursor-pointer"
        >
          不服再瞪一局
        </button>
      )}
    </div>
  );
}

/** 11. NaiwaAwoogaDiffCompare — 眼珠弹出三寸 Before/After 蜕皮对比镜 */
export function NaiwaAwoogaDiffCompare({ className }: { className?: string }) {
  const [side, setSide] = useState<'slop' | 'naiwa'>('naiwa');

  return (
    <div className={cn('inline-flex items-center gap-3 p-3 rounded-[28px] bg-[#FFFDF8] border-2 border-[#ECCB74] select-none', className)}>
      <button
        type="button"
        onMouseEnter={() => setSide('slop')}
        onClick={() => setSide('slop')}
        className={cn(
          'px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer',
          side === 'slop' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-100 text-slate-500 border-slate-200'
        )}
      >
        🤖 紫蓝塑料
      </button>

      <img
        src="/assets/ui-awooga-eyes.png"
        alt="Awooga Loupe"
        className={cn(
          'w-14 h-16 object-contain transition-transform duration-200',
          side === 'slop' ? 'scale-x-[-1] opacity-65' : 'scale-110'
        )}
      />

      <button
        type="button"
        onMouseEnter={() => {
          setSide('naiwa');
          playMoltSfx('boing');
        }}
        onClick={() => setSide('naiwa')}
        className={cn(
          'px-3 py-2 rounded-2xl text-xs font-black border-2 transition-all cursor-pointer',
          side === 'naiwa'
            ? 'bg-gradient-to-b from-[#FFE57F] to-[#FFA800] text-[#4A3208] border-[#E08900] scale-105 shadow'
            : 'bg-[#FFF9E6] text-[#7A5B2E] border-[#EAD096]'
        )}
      >
        🍼 3D 奶娃真身
      </button>
    </div>
  );
}

/** 12. NaiwaBloodshotOvertimeAlert — 熬夜红血丝爆肝过载告警脸 */
export function NaiwaBloodshotOvertimeAlert({
  cpu = 94,
  className,
}: {
  cpu?: number;
  className?: string;
}) {
  const bloodEye = (
    <div className="relative w-full h-full flex items-center justify-center bg-[#F4A69E]/45">
      <span className="absolute inset-0.5 rounded-full border-2 border-dashed border-[#D9381E]/75 animate-spin" style={{ animationDuration: '6s' }} />
      <span className="w-3 h-3 rounded-full bg-[#1F120E]" />
    </div>
  );

  return (
    <div className={cn('inline-flex items-center gap-3 p-2.5 pr-4 rounded-3xl bg-[#FFF2EE] border-2 border-[#F2A699] select-none', className)}>
      <BlankEyeballFace size="w-16 h-16" leftSocket={bloodEye} rightSocket={bloodEye} />
      <div>
        <div className="text-xs font-black text-[#7D2216]">🩸 眼珠布满红血丝告警：GPU 爆肝 {cpu}%</div>
        <div className="text-[10px] font-bold text-[#9C4234]">连续搬砖 72 小时未合眼，快给奶娃放假</div>
      </div>
    </div>
  );
}

/** 13. NaiwaRadarScannerEyes — 双瞳声呐旋转扫描探针 */
export function NaiwaRadarScannerEyes({ className }: { className?: string }) {
  const sweep = (
    <div
      style={{
        background: 'conic-gradient(from 0deg, rgba(20,60,35,0.85) 0deg, transparent 90deg, transparent 360deg)',
      }}
      className="w-full h-full rounded-full animate-spin flex items-center justify-center"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
    </div>
  );

  return (
    <div className={cn('inline-flex items-center gap-3 p-2.5 pr-4 rounded-full bg-[#FFFDF8] border-2 border-[#ECCB74] select-none', className)}>
      <BlankEyeballFace size="w-16 h-16" leftSocket={sweep} rightSocket={sweep} />
      <div>
        <div className="text-xs font-black text-[#4A3510]">📡 双眼声呐扫描局域网节点中...</div>
        <div className="text-[10px] font-mono font-bold text-[#2B8A57]">3 个活跃 Agent 已锁定</div>
      </div>
    </div>
  );
}

/** 14. NaiwaBinaryEyeByte — 左眼 0/1 · 右眼 0/1 二进制双位拨码脸 */
export function NaiwaBinaryEyeByte({ className }: { className?: string }) {
  const [bL, setBL] = useState(1);
  const [bR, setBR] = useState(0);

  return (
    <div className={cn('inline-flex flex-col items-center gap-1.5 select-none', className)}>
      <div className="relative w-32 h-32">
        <img src="/assets/ui-blank-eyeballs.png" alt="" className="w-full h-full object-contain pointer-events-none" />
        <button
          type="button"
          onClick={() => {
            playMoltSfx('pop');
            setBL((v) => 1 - v);
          }}
          className="absolute left-[14.6%] top-[35.2%] w-[22%] h-[22%] rounded-full flex items-center justify-center font-mono text-xs font-black text-[#1A1410] hover:bg-black/10 cursor-pointer"
        >
          {bL}
        </button>
        <button
          type="button"
          onClick={() => {
            playMoltSfx('pop');
            setBR((v) => 1 - v);
          }}
          className="absolute left-[63.1%] top-[35.2%] w-[22%] h-[22%] rounded-full flex items-center justify-center font-mono text-xs font-black text-[#1A1410] hover:bg-black/10 cursor-pointer"
        >
          {bR}
        </button>
      </div>
      <span className="text-xs font-mono font-black text-[#4A3510]">
        二进制眼珠码：0b{bL}{bR} (= {bL * 2 + bR})
      </span>
    </div>
  );
}

/** 15. NaiwaSleepyEyelidDimmer — 上下眼皮打架护眼亮度调光器 */
export function NaiwaSleepyEyelidDimmer({
  brightness = 40,
  onChange,
  className,
}: {
  brightness?: number; // 0 (asleep) .. 100 (wide awake)
  onChange?: (n: number) => void;
  className?: string;
}) {
  const [val, setVal] = useState(brightness);
  const lidDrop = 100 - val; // 0% lid at 100 brightness, 92% closed lid at 0 brightness

  const sleepyEye = (
    <div className="relative w-full h-full flex items-center justify-center">
      <span className="w-3.5 h-3.5 rounded-full bg-[#16120E]" />
      {/* Drooping 3D golden upper eyelid! */}
      <span
        style={{ height: `${Math.min(92, lidDrop)}%` }}
        className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#F5B52E] to-[#D99416] border-b border-[#8C5B08]/50 transition-all duration-100"
      />
    </div>
  );

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none', className)}>
      <BlankEyeballFace size="w-36 h-36" leftSocket={sleepyEye} rightSocket={sleepyEye} />
      <input
        type="range"
        min={0}
        max={100}
        value={val}
        onChange={(e) => {
          const n = Number(e.target.value);
          setVal(n);
          onChange?.(n);
        }}
        className="w-40 accent-[#F59E0B] cursor-ew-resize"
      />
      <span className="text-xs font-black text-[#4A3510]">
        😴 困成死鱼眼调光器：{val}% {val < 20 ? '（眼皮彻底焊死睡着了 zZZ）' : ''}
      </span>
    </div>
  );
}
