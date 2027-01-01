import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { playMoltSfx } from './sfx';

/* ============================================================================
 * MODULE 1: HEAD, CRANIUM, NOSTRILS, TEETH & CHEEK ANATOMY (16 COMPONENTS)
 * Every single control is physically built inside Naiwa's 3D head parts!
 * ========================================================================== */

/** 1. NaiwaNostrilOutletSwitch — 双鼻孔两孔电源插座通电开关 */
export function NaiwaNostrilOutletSwitch({
  plugged: controlled,
  onChange,
  label = '双鼻孔 220V 脑电波插座',
  className,
}: {
  plugged?: boolean;
  onChange?: (next: boolean) => void;
  label?: string;
  className?: string;
}) {
  const [internal, setInternal] = useState(false);
  const plugged = controlled ?? internal;
  const toggle = () => {
    const next = !plugged;
    setInternal(next);
    onChange?.(next);
    playMoltSfx(next ? 'stomp' : 'pop');
  };

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none', className)}>
      <button
        type="button"
        onClick={toggle}
        className="group relative w-44 h-44 cursor-pointer focus:outline-none"
        title="点击把双脚插头直接捅进奶娃两个大鼻孔里通电！"
      >
        <img
          src="/assets/ui-nostril-outlet.png"
          alt="Nostril Power Outlet"
          className={cn(
            'w-full h-full object-contain drop-shadow-[0_12px_20px_rgba(165,105,10,0.28)] transition-transform duration-150',
            plugged && 'scale-105 brightness-105'
          )}
        />
        {/* 3D Two-Prong Plug sliding straight into the two nostril holes (x=40..60%, y=45..67%) */}
        <div
          className={cn(
            'pointer-events-none absolute left-1/2 -translate-x-1/2 flex flex-col items-center transition-all duration-200 ease-out',
            plugged ? 'top-[54%] scale-95' : 'top-[72%] group-hover:top-[64%]'
          )}
        >
          {/* Two metal prongs */}
          <div className="flex gap-3">
            <span
              className={cn(
                'w-2 rounded-t-full bg-gradient-to-r from-slate-300 via-white to-slate-400 border border-slate-500 transition-all',
                plugged ? 'h-1.5 opacity-60' : 'h-5'
              )}
            />
            <span
              className={cn(
                'w-2 rounded-t-full bg-gradient-to-r from-slate-300 via-white to-slate-400 border border-slate-500 transition-all',
                plugged ? 'h-1.5 opacity-60' : 'h-5'
              )}
            />
          </div>
          {/* Plug body + cord */}
          <div
            className={cn(
              'px-2.5 py-1 rounded-xl border-2 text-[10px] font-black shadow-lg flex items-center gap-1 whitespace-nowrap',
              plugged
                ? 'bg-[#3B9B6C] border-[#9AE6BE] text-white shadow-[0_0_16px_rgba(79,179,131,0.65)]'
                : 'bg-[#4A3510] border-[#8C6D3F] text-[#FFF7DF]'
            )}
          >
            <span>{plugged ? '⚡ 已插鼻通电' : '🔌 捅进鼻孔'}</span>
          </div>
        </div>
      </button>
      <span className="text-xs font-black text-[#4A3510]">
        {label} ·{' '}
        <span className={plugged ? 'text-[#2B8A57]' : 'text-[#8C6D3F]'}>
          {plugged ? 'ONLINE (鼻息供电中)' : 'UNPLUGGED'}
        </span>
      </span>
    </div>
  );
}

/** 2. NaiwaNostrilDualInput — 左鼻孔 / 右鼻孔双孔数值对输入器 (如 Host:Port / Min:Max) */
export function NaiwaNostrilDualInput({
  leftValue = '127',
  rightValue = '5173',
  onChange,
  className,
}: {
  leftValue?: string;
  rightValue?: string;
  onChange?: (pair: [string, string]) => void;
  className?: string;
}) {
  const [lv, setLv] = useState(leftValue);
  const [rv, setRv] = useState(rightValue);

  return (
    <div className={cn('inline-flex flex-col items-center gap-1.5 select-none', className)}>
      <div className="relative w-48 h-44">
        <img
          src="/assets/ui-nostril-outlet.png"
          alt="Dual Nostril Input"
          className="w-full h-full object-contain pointer-events-none drop-shadow-[0_10px_18px_rgba(165,105,10,0.26)]"
        />
        {/* Left Nostril Input */}
        <input
          value={lv}
          maxLength={4}
          onChange={(e) => {
            setLv(e.target.value);
            onChange?.([e.target.value, rv]);
          }}
          aria-label="左鼻孔输入"
          className="absolute left-[33%] top-[43.5%] w-[15.5%] h-[18%] rounded-full bg-[#2A180D]/90 text-[#FFE57F] text-[10px] font-mono font-black text-center border border-[#D98A12]/60 focus:outline-none focus:ring-2 focus:ring-[#FFE57F]"
        />
        {/* Right Nostril Input */}
        <input
          value={rv}
          maxLength={4}
          onChange={(e) => {
            setRv(e.target.value);
            onChange?.([lv, e.target.value]);
          }}
          aria-label="右鼻孔输入"
          className="absolute right-[33%] top-[43.5%] w-[15.5%] h-[18%] rounded-full bg-[#2A180D]/90 text-[#7CD4A6] text-[10px] font-mono font-black text-center border border-[#D98A12]/60 focus:outline-none focus:ring-2 focus:ring-[#7CD4A6]"
        />
      </div>
      <span className="text-[11px] font-black text-[#5C4014]">
        左鼻孔填主机 `{lv}` : 右鼻孔填端口 `{rv}`
      </span>
    </div>
  );
}

/** 3. NaiwaSneezeClearButton — 挠鼻孔蓄力打喷嚏一键崩飞重置键 */
export function NaiwaSneezeClearButton({
  onSneeze,
  className,
}: {
  onSneeze?: () => void;
  className?: string;
}) {
  const [tickles, setTickles] = useState(0);
  const [sneezing, setSneezing] = useState(false);

  const tickle = () => {
    const next = tickles + 1;
    if (next >= 3) {
      playMoltSfx('spit');
      setSneezing(true);
      setTickles(0);
      onSneeze?.();
      setTimeout(() => setSneezing(false), 600);
    } else {
      playMoltSfx('pop');
      setTickles(next);
    }
  };

  return (
    <button
      type="button"
      onClick={tickle}
      className={cn(
        'group inline-flex items-center gap-3 p-2 pr-4 rounded-full bg-[#FFFDF8] border-2 border-[#ECCB74] shadow-md cursor-pointer select-none transition-transform',
        tickles > 0 && 'animate-molt-wiggle',
        sneezing && 'scale-110 bg-[#FFE4E1] border-[#E04F4F]',
        className
      )}
    >
      <img src="/assets/ui-nostril-outlet.png" alt="" className="w-12 h-12 object-contain" />
      <div className="text-left">
        <div className="text-xs font-black text-[#4A3510]">
          {sneezing
            ? '🤧 阿嚏！！！缓存全喷飞了！'
            : tickles === 0
            ? '羽毛挠鼻孔重置键（连挠 3 下打喷嚏）'
            : `鼻子发痒蓄力中... (${tickles}/3)`}
        </div>
        <div className="text-[10px] font-bold text-[#8C6D3F]">防误触连挠三下鼻孔才触发危险清空</div>
      </div>
    </button>
  );
}

/** 4. NaiwaTeethRating — 八颗大白牙「打掉几颗牙」星级评分替代组件 */
export function NaiwaTeethRating({
  value = 6,
  onChange,
  className,
}: {
  value?: number; // 0..8 intact teeth
  onChange?: (teeth: number) => void;
  className?: string;
}) {
  const [teeth, setTeeth] = useState(value);

  const pick = (n: number) => {
    const next = n === teeth ? n - 1 : n;
    setTeeth(next);
    onChange?.(next);
    playMoltSfx(next < teeth ? 'smash' : 'pop');
  };

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none w-full max-w-sm', className)}>
      <div className="relative w-full">
        <img
          src="/assets/ui-piano-teeth.png"
          alt="8 Teeth Grin Rating"
          className="w-full h-auto block pointer-events-none drop-shadow-[0_10px_18px_rgba(165,105,10,0.28)]"
        />
        {/* 8 interactive tooth hitboxes precisely aligned across x=15.3%..95.3%, y=35.8%..66.5% */}
        <div className="absolute left-[15.5%] right-[15.5%] top-[36%] bottom-[42%] grid grid-cols-8 gap-0.5">
          {Array.from({ length: 8 }, (_, idx) => {
            const toothNum = idx + 1;
            const knockedOut = toothNum > teeth;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => pick(toothNum)}
                title={`保留 ${toothNum} 颗好牙（打掉 ${8 - toothNum} 颗）`}
                className={cn(
                  'w-full h-full rounded-b-lg cursor-pointer transition-all duration-150 focus:outline-none',
                  knockedOut
                    ? 'bg-[#381014]/92 shadow-inner'
                    : 'bg-transparent hover:bg-[#FFE57F]/35'
                )}
              />
            );
          })}
        </div>
      </div>
      <div className="text-xs font-black text-[#4A3510]">
        🦷 好评留牙度：<span className="text-[#D97706]">{teeth} / 8 颗大白牙</span>
        {teeth < 8 ? `（已被差评打豁了 ${8 - teeth} 颗门牙！）` : '（满口好牙五星好评！）'}
      </div>
    </div>
  );
}

/** 5. NaiwaTeethPianoSynth — 弹奏奶娃八颗大白牙 C 大调真实合成器电子琴 */
const C_MAJOR_HZ = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25];
const NOTE_NAMES = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si', 'Do+'];

export function NaiwaTeethPianoSynth({ className }: { className?: string }) {
  const [activeTooth, setActiveTooth] = useState<number | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);

  const playNote = (idx: number) => {
    setActiveTooth(idx);
    setTimeout(() => setActiveTooth((prev) => (prev === idx ? null : prev)), 180);
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      if (!ctxRef.current) ctxRef.current = new Ctx();
      const ctx = ctxRef.current;
      if (ctx.state === 'suspended') ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(C_MAJOR_HZ[idx], ctx.currentTime);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.33);
    } catch {
      // ignore
    }
  };

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none w-full max-w-sm', className)}>
      <div className="relative w-full">
        <img
          src="/assets/ui-piano-teeth.png"
          alt="Teeth Piano"
          className="w-full h-auto block pointer-events-none drop-shadow-[0_10px_18px_rgba(165,105,10,0.28)]"
        />
        <div className="absolute left-[15.5%] right-[15.5%] top-[36%] bottom-[42%] grid grid-cols-8 gap-0.5">
          {NOTE_NAMES.map((n, idx) => (
            <button
              key={n}
              type="button"
              onPointerDown={() => playNote(idx)}
              className={cn(
                'flex items-end justify-center pb-0.5 rounded-b-lg text-[9px] font-black text-[#6E4B0E] cursor-pointer transition-all focus:outline-none',
                activeTooth === idx
                  ? 'bg-[#FFE066]/75 translate-y-1 shadow-inner text-[#B91C1C]'
                  : 'hover:bg-[#FFF3B8]/40'
              )}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
      <span className="text-xs font-black text-[#5C4014]">
        🎹 直接点击奶娃嘴里的 8 颗大白牙弹奏八度牙琴！
      </span>
    </div>
  );
}

/** 6. NaiwaBitmaskTeethPicker — 拔牙式星期排班 / Cron 位选择器 */
export function NaiwaBitmaskTeethPicker({
  defaultDays = [0, 1, 2, 3, 4],
  className,
}: {
  defaultDays?: number[];
  className?: string;
}) {
  const DAYS = ['一', '二', '三', '四', '五', '六', '日', '全'];
  const [onSet, setOnSet] = useState<number[]>(defaultDays);

  const toggle = (idx: number) => {
    playMoltSfx('jaw');
    if (idx === 7) {
      setOnSet(onSet.length >= 7 ? [] : [0, 1, 2, 3, 4, 5, 6]);
      return;
    }
    setOnSet((p) => (p.includes(idx) ? p.filter((x) => x !== idx) : [...p, idx]));
  };

  return (
    <div className={cn('inline-flex flex-col items-center gap-1.5 select-none w-full max-w-sm', className)}>
      <div className="relative w-full">
        <img src="/assets/ui-piano-teeth.png" alt="" className="w-full h-auto block pointer-events-none" />
        <div className="absolute left-[15.5%] right-[15.5%] top-[36%] bottom-[42%] grid grid-cols-8 gap-0.5">
          {DAYS.map((d, idx) => {
            const active = idx === 7 ? onSet.length === 7 : onSet.includes(idx);
            return (
              <button
                key={d}
                type="button"
                onClick={() => toggle(idx)}
                className={cn(
                  'flex items-center justify-center rounded-b-lg text-[10px] font-black cursor-pointer transition-all',
                  active
                    ? 'text-[#3D2506] hover:bg-[#FFE57F]/40'
                    : 'bg-[#381014]/92 text-[#FFF2C2]/45'
                )}
              >
                {d}
              </button>
            );
          })}
        </div>
      </div>
      <span className="text-[11px] font-bold text-[#5C4014]">
        亮白牙 = 值班日（已选 {onSet.length} 天），拔黑牙 = 摸鱼休息日
      </span>
    </div>
  );
}

/** 7. NaiwaOpenBrainMemoryMeter — 掀开秃头天灵盖脑容量/上下文水位计 */
export function NaiwaOpenBrainMemoryMeter({
  percent = 74,
  label = 'Context 脑浆占用水位',
  className,
}: {
  percent?: number;
  label?: string;
  className?: string;
}) {
  const [lvl, setLvl] = useState(percent);

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none', className)}>
      <div
        onClick={() => {
          playMoltSfx('boing');
          setLvl((p) => (p >= 95 ? 20 : p + 25));
        }}
        className="relative w-44 h-48 cursor-pointer group"
        title="点击往掀开的秃头脑壳里继续灌上下文脑浆！"
      >
        <img
          src="/assets/ui-open-skull.png"
          alt="Open Skull Cranium Meter"
          className="w-full h-full object-contain block pointer-events-none drop-shadow-[0_12px_22px_rgba(165,105,10,0.28)]"
        />
        {/* Brain bowl fill badge positioned directly inside the open cranium cavity (x=28..68%, y=39..50%) */}
        <div className="pointer-events-none absolute left-[28%] w-[42%] top-[38%] h-[12%] rounded-full overflow-hidden flex items-end justify-center border border-[#D16B7A]/40 bg-[#4A1C17]/15">
          <div
            style={{ height: `${lvl}%` }}
            className={cn(
              'w-full transition-all duration-300 flex items-center justify-center',
              lvl > 85
                ? 'bg-gradient-to-t from-[#E04F4F] to-[#FF9E9E] animate-pulse'
                : 'bg-gradient-to-t from-[#E87A90] to-[#FFC2CE]'
            )}
          />
          <span className="absolute inset-0 flex items-center justify-center text-[10px] font-mono font-black text-[#4A151B]">
            {lvl}%
          </span>
        </div>
        {lvl > 85 && (
          <span className="pointer-events-none absolute top-[22%] left-[38%] text-xs font-black px-2 py-0.5 rounded-full bg-[#B91C1C] text-white animate-bounce">
            ♨️ 脑仁煮沸啦！
          </span>
        )}
      </div>
      <span className="text-xs font-black text-[#4A3510]">
        {label}：{lvl}%（点脑壳加压）
      </span>
    </div>
  );
}

/** 8. NaiwaPromptInjectorSkull — 掀开天灵盖直接往脑壳碗里塞 System Prompt */
export function NaiwaPromptInjectorSkull({
  defaultThoughts = ['你是一只死鱼眼奶娃', '禁止输出紫蓝塑料卡片'],
  className,
}: {
  defaultThoughts?: string[];
  className?: string;
}) {
  const [chips, setChips] = useState(defaultThoughts);
  const [draft, setDraft] = useState('');

  const inject = () => {
    if (!draft.trim()) return;
    playMoltSfx('splat');
    setChips((p) => [draft.trim(), ...p.slice(0, 2)]);
    setDraft('');
  };

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none w-full max-w-xs', className)}>
      <div className="relative w-44 h-44">
        <img src="/assets/ui-open-skull.png" alt="" className="w-full h-full object-contain pointer-events-none" />
        {/* Floating injected thought pills sticking out of the open cranium bowl! */}
        <div className="absolute left-[18%] right-[18%] top-[24%] flex flex-col items-center gap-1">
          {chips.slice(0, 2).map((c, i) => (
            <span
              key={i}
              onClick={() => setChips((p) => p.filter((_, idx) => idx !== i))}
              className="px-2.5 py-0.5 rounded-full bg-[#FFFDF8]/95 border border-[#E88383] text-[10px] font-black text-[#5C1D1D] shadow cursor-pointer truncate max-w-full hover:line-through"
              title="点击从脑壳里抠出这条思想"
            >
              🧠 {c}
            </span>
          ))}
        </div>
      </div>
      <div className="flex w-full gap-1.5">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && inject()}
          placeholder="往掀开的脑壳里塞条指令..."
          className="flex-1 px-3 py-1.5 rounded-full bg-[#FFFDF8] border-2 border-[#ECCB74] text-xs font-bold text-[#4A3510] focus:outline-none"
        />
        <button
          type="button"
          onClick={inject}
          className="px-3 py-1.5 rounded-full bg-gradient-to-b from-[#FFE57F] to-[#FFA800] text-xs font-black text-[#4A3208] shadow-[0_2.5px_0_0_#D98600] cursor-pointer"
        >
          灌脑
        </button>
      </div>
    </div>
  );
}

/** 9. NaiwaBrainFreezeToggle — 深度烧脑推理 ↔ 空脑壳省流切换头 */
export function NaiwaBrainFreezeToggle({
  smart: controlled,
  onChange,
  className,
}: {
  smart?: boolean;
  onChange?: (next: boolean) => void;
  className?: string;
}) {
  const [internal, setInternal] = useState(true);
  const smart = controlled ?? internal;

  return (
    <button
      type="button"
      onClick={() => {
        playMoltSfx(smart ? 'poot' : 'laugh');
        setInternal(!smart);
        onChange?.(!smart);
      }}
      className={cn(
        'inline-flex items-center gap-3 p-2.5 pr-4 rounded-3xl border-2 cursor-pointer select-none transition-all text-left',
        smart
          ? 'bg-gradient-to-r from-[#FFF6DC] to-[#FFE8EC] border-[#E8959E] shadow-md'
          : 'bg-[#FFFDF8] border-[#EAD096]',
        className
      )}
    >
      <img
        src={smart ? '/assets/ui-open-skull.png' : '/assets/ui-head-tunnel.png'}
        alt=""
        className="w-16 h-16 object-contain shrink-0"
      />
      <div>
        <div className="text-xs font-black text-[#4A3510]">
          {smart ? '🧠 掀盖烧脑推理态 (Thinking High)' : '🕳️ 脑子空空穿堂风态 (0 Token 瞎答)'}
        </div>
        <div className="text-[10px] font-bold text-[#8C6D3F] mt-0.5">
          点击在「掀天灵盖装满脑浆」与「穿脑空洞」间切换
        </div>
      </div>
    </button>
  );
}

/** 10. NaiwaCheekPuffStorage — 仓鼠鼓腮帮左右双盘存储膨胀球 */
export function NaiwaCheekPuffStorage({
  leftPct = 68,
  rightPct = 85,
  className,
}: {
  leftPct?: number;
  rightPct?: number;
  className?: string;
}) {
  const [lp, setLp] = useState(leftPct);
  const [rp, setRp] = useState(rightPct);
  const avgScale = 0.92 + ((lp + rp) / 200) * 0.22;

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none', className)}>
      <div
        onClick={() => {
          playMoltSfx('boing');
          setLp((p) => (p >= 95 ? 25 : p + 18));
          setRp((p) => (p >= 95 ? 30 : p + 15));
        }}
        className="relative w-48 h-48 cursor-pointer flex items-center justify-center"
        title="点击继续往两边腮帮子里塞缓存数据！"
      >
        <img
          src="/assets/ui-puffed-cheeks.png"
          alt="Puffed Cheeks Storage"
          style={{ transform: `scaleX(${avgScale}) scaleY(${0.96 + (avgScale - 1) * 0.3})` }}
          className="w-full h-full object-contain transition-transform duration-200 drop-shadow-[0_12px_20px_rgba(165,105,10,0.28)]"
        />
        <span className="pointer-events-none absolute left-[14%] top-[46%] px-2 py-0.5 rounded-full bg-white/85 text-[10px] font-black text-[#4A3208] shadow">
          左腮 {lp}%
        </span>
        <span className="pointer-events-none absolute right-[14%] top-[46%] px-2 py-0.5 rounded-full bg-white/85 text-[10px] font-black text-[#4A3208] shadow">
          右腮 {rp}%
        </span>
      </div>
      <span className="text-xs font-black text-[#4A3510]">
        🐹 左右腮帮双缓存球（越塞腮帮子鼓得越圆！）
      </span>
    </div>
  );
}

/** 11. NaiwaBreathHoldCountdown — 鼓腮帮憋气倒计时番茄钟 */
export function NaiwaBreathHoldCountdown({
  seconds = 10,
  className,
}: {
  seconds?: number;
  className?: string;
}) {
  const [left, setLeft] = useState(seconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (left <= 0) {
      setRunning(false);
      playMoltSfx('poot');
      return;
    }
    const id = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [running, left]);

  return (
    <div className={cn('inline-flex items-center gap-3.5 p-3 pr-5 rounded-[28px] bg-[#FFFDF8] border-2 border-[#ECCB74] select-none', className)}>
      <img
        src={running ? '/assets/ui-puffed-cheeks.png' : '/assets/naiwa-chaos.png'}
        alt=""
        className={cn(
          'w-16 h-16 object-contain transition-transform',
          running && 'scale-110 animate-molt-neck-tremor'
        )}
      />
      <div>
        <div className="text-xs font-black text-[#4A3510]">
          {running ? `😤 鼓腮死命憋气倒计时：${left}s` : left === 0 ? '😮‍💨 噗——憋不住呼气啦！' : `憋气专注计时器 (${left}s)`}
        </div>
        <button
          type="button"
          onClick={() => {
            playMoltSfx('boing');
            if (left <= 0) setLeft(seconds);
            setRunning((r) => !r);
          }}
          className="mt-1.5 px-3 py-1 rounded-full bg-gradient-to-b from-[#FFE57F] to-[#FFA800] text-[11px] font-black text-[#4A3208] cursor-pointer"
        >
          {running ? '暂停喘口气' : left <= 0 ? '再憋一轮' : '开始憋气'}
        </button>
      </div>
    </div>
  );
}

/** 12. NaiwaCheekPullElasticSlider — 挖煤手捏脸皮麻薯回弹滑块 */
export function NaiwaCheekPullElasticSlider({
  value = 45,
  onChange,
  snapBack = false,
  className,
}: {
  value?: number;
  onChange?: (n: number) => void;
  snapBack?: boolean;
  className?: string;
}) {
  const [val, setVal] = useState(value);
  const stretch = 1 + (val / 100) * 0.28;

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none w-full max-w-xs', className)}>
      <div className="relative w-44 h-36 flex items-center justify-center">
        <img
          src="/assets/ui-cheek-pinch.png"
          alt="Pinched Mochi Cheek"
          style={{ transform: `scaleX(${stretch})`, transformOrigin: 'right center' }}
          className="w-40 h-36 object-contain transition-transform duration-100 drop-shadow-[0_10px_18px_rgba(165,105,10,0.28)]"
        />
      </div>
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
        onPointerUp={() => {
          if (snapBack) {
            playMoltSfx('boing');
            setVal(0);
          }
        }}
        className="w-44 accent-[#F59E0B] cursor-ew-resize"
      />
      <span className="text-xs font-black text-[#4A3510]">
        🤏 挖煤手扯麻薯脸皮弹性度：{val}%
      </span>
    </div>
  );
}

/** 13. NaiwaEmptyHeadTunnelToggle — 左耳进右耳出穿脑空洞免打扰开关 */
export function NaiwaEmptyHeadTunnelToggle({
  ignoreAll: controlled,
  onChange,
  className,
}: {
  ignoreAll?: boolean;
  onChange?: (next: boolean) => void;
  className?: string;
}) {
  const [internal, setInternal] = useState(true);
  const on = controlled ?? internal;

  return (
    <button
      type="button"
      onClick={() => {
        playMoltSfx('boing');
        setInternal(!on);
        onChange?.(!on);
      }}
      className={cn(
        'relative inline-flex items-center gap-3 p-2.5 pr-5 rounded-[28px] border-2 cursor-pointer select-none text-left transition-all',
        on ? 'bg-[#FFF7DC] border-[#F2B830] shadow-md' : 'bg-[#FFFDF8] border-[#EAD096]',
        className
      )}
    >
      <div className="relative w-16 h-16 shrink-0">
        <img src="/assets/ui-head-tunnel.png" alt="Empty Head Tunnel" className="w-full h-full object-contain" />
        {on && (
          <span className="pointer-events-none absolute left-1 top-[34%] px-1.5 py-0.2 rounded-full bg-[#3B9B6C] text-white text-[8px] font-black animate-bounce">
            穿脑过→
          </span>
        )}
      </div>
      <div>
        <div className="text-xs font-black text-[#4A3510]">
          {on ? '🕳️ 左耳进右耳出免打扰：已开启' : '👂 认真听讲模式：已关闭穿脑洞'}
        </div>
        <div className="text-[10px] font-bold text-[#8C6D3F] mt-0.5">
          所有垃圾通知直接从脑壳大洞穿过去，绝不进脑子
        </div>
      </div>
    </button>
  );
}

/** 14. NaiwaQTipCacheCleaner — 棉签捅穿空脑壳隧道来回搓洗清缓存器 */
export function NaiwaQTipCacheCleaner({ className }: { className?: string }) {
  const [pos, setPos] = useState(50);
  const [scrubs, setScrubs] = useState(0);

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none w-full max-w-xs', className)}>
      <div className="relative w-48 h-36 flex items-center justify-center overflow-hidden">
        {/* Q-Tip stick passing visually across the temple tunnel! */}
        <div
          style={{ transform: `translateX(${(pos - 50) * 0.7}px) rotate(-8deg)` }}
          className="pointer-events-none absolute top-[35%] w-40 h-2.5 bg-[#FFFDF8] border border-[#D8C69E] rounded-full flex items-center justify-between z-0 shadow"
        >
          <span className="w-6 h-4 -ml-2 rounded-full bg-white border border-[#E5D5B5] shadow-inner" />
          <span className="w-6 h-4 -mr-2 rounded-full bg-white border border-[#E5D5B5] shadow-inner" />
        </div>
        <img
          src="/assets/ui-head-tunnel.png"
          alt="Tunnel Scrub"
          className="relative z-10 w-36 h-36 object-contain pointer-events-none"
        />
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => {
          setPos(Number(e.target.value));
          setScrubs((s) => s + 1);
        }}
        className="w-44 accent-[#F59E0B] cursor-ew-resize"
      />
      <span className="text-xs font-black text-[#5C4014]">
        🧼 来回拉棉签捅穿脑洞清垃圾（已搓洗 {Math.floor(scrubs / 6)} MB）
      </span>
    </div>
  );
}

/** 15. NaiwaTongueColorLicker — 伸舌头舔色卡品鉴取色器 */
const TASTE_SWATCHES = [
  { hex: '#FFC629', name: '纯正蛋黄软胶味', verdict: '👅 嗯~ 香甜本命色！' },
  { hex: '#7CD4A6', name: '豆绿死鱼眼薄荷味', verdict: '👅 清凉护眼，准过！' },
  { hex: '#5C4014', name: '正宗山西挖煤焦糖味', verdict: '👅 够醇厚，绝不发黑！' },
  { hex: '#6366F1', name: 'AI 紫蓝塑料工业味', verdict: '🤢 呸呸呸！一股塑料味！' },
];

export function NaiwaTongueColorLicker({ className }: { className?: string }) {
  const [picked, setPicked] = useState(TASTE_SWATCHES[0]);

  return (
    <div className={cn('inline-flex flex-col items-center gap-2.5 select-none', className)}>
      <div className="relative w-36">
        <img src="/assets/ui-tongue-head.png" alt="Tongue Licker" className="w-full h-auto block" />
        {/* Tinted taste drop right on the tip of Naiwa's tongue! */}
        <span
          style={{ backgroundColor: picked.hex }}
          className="pointer-events-none absolute bottom-[8%] left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-2 border-white shadow-md transition-colors duration-200"
        />
      </div>
      <div className="flex gap-2">
        {TASTE_SWATCHES.map((s) => (
          <button
            key={s.hex}
            type="button"
            onClick={() => {
              playMoltSfx(s.hex === '#6366F1' ? 'spit' : 'chomp');
              setPicked(s);
            }}
            style={{ backgroundColor: s.hex }}
            className={cn(
              'w-7 h-7 rounded-full border-2 border-white shadow cursor-pointer transition-transform',
              picked.hex === s.hex && 'scale-125 ring-2 ring-[#4A3510]'
            )}
            title={s.name}
          />
        ))}
      </div>
      <div className="text-xs font-black text-[#4A3510]">
        {picked.verdict} <code className="font-mono opacity-75">{picked.hex}</code>
      </div>
    </div>
  );
}

/** 16. NaiwaForeheadSlapCaptcha — 连拍三下光滑大秃脑门开机核验 */
export function NaiwaForeheadSlapCaptcha({ className }: { className?: string }) {
  const [slaps, setSlaps] = useState(0);
  const awake = slaps >= 3;

  return (
    <button
      type="button"
      onClick={() => {
        playMoltSfx(slaps + 1 >= 3 ? 'laugh' : 'splat');
        setSlaps((s) => (s >= 3 ? 0 : s + 1));
      }}
      className={cn(
        'group relative inline-flex items-center gap-3 p-2.5 pr-4 rounded-3xl border-2 cursor-pointer select-none text-left transition-all',
        awake ? 'bg-[#E6F8EE] border-[#7CC9A2]' : 'bg-[#FFFDF8] border-[#ECCB74]',
        className
      )}
    >
      <div className="relative w-14 h-14 shrink-0">
        <img
          src={awake ? '/assets/naiwa-chaos.png' : '/assets/ui-knob-head.png'}
          alt="Bald Forehead"
          className="w-full h-full object-contain group-active:scale-y-90 group-active:scale-x-110 transition-transform"
        />
        {slaps > 0 && !awake && (
          <span className="pointer-events-none absolute top-1 left-1/2 -translate-x-1/2 text-[10px] font-black text-[#D9381E]">
            啪×{slaps}
          </span>
        )}
      </div>
      <div>
        <div className="text-xs font-black text-[#4A3510]">
          {awake ? '👋 啪啪啪！秃脑门拍醒验证通过！' : `👋 请连拍 3 下光滑秃脑门唤醒 (${slaps}/3)`}
        </div>
        <div className="text-[10px] font-bold text-[#8C6D3F]">无背刺纯平大光头手感极佳</div>
      </div>
    </button>
  );
}
