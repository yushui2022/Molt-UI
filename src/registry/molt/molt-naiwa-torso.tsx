import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { playMoltSfx } from './sfx';

/* ============================================================================
 * MODULE 3: SWALLOWED-SCREEN TORSO, KANGAROO POUCH, BELLY ZIPPER & STOMACH (16)
 * ZERO "mascot pasted next to a box" — the canvas IS Naiwa's stretched 3D torso!
 * ========================================================================== */

/** 1. NaiwaSwallowedCard — 一口吞下整块 16:9 显示屏的 3D 奶娃肉身卡片 */
export function NaiwaSwallowedCard({
  title = '被奶娃一口吞进肚子里的卡片',
  badge = '真·肉身容器',
  children,
  className,
}: {
  title?: string;
  badge?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('relative w-full max-w-lg aspect-[760/402] select-none mx-auto', className)}>
      <img
        src="/assets/ui-swallowed-screen.png"
        alt="Swallowed Screen Torso Card"
        className="w-full h-full object-fill block pointer-events-none drop-shadow-[0_16px_28px_rgba(165,105,10,0.28)]"
      />
      <div className="absolute left-[18.8%] right-[18.8%] top-[28%] bottom-[26%] flex flex-col justify-between p-2.5 sm:p-3.5 overflow-y-auto text-[#4A3510]">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-xs sm:text-sm font-black leading-snug">{title}</h4>
          <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#FFE57F] text-[10px] font-black text-[#4A3208]">
            {badge}
          </span>
        </div>
        <div className="text-[11px] sm:text-xs font-bold text-[#6E5023] leading-relaxed my-auto">
          {children || '不是在框顶贴个小头——是奶娃把整张 16:9 卡片生吞进了肚皮里，身体被撑成了长方形！'}
        </div>
      </div>
    </div>
  );
}

/** 2. NaiwaFlyingSquirrelTextarea — 四肢扯向四角摊成飞鼠皮的大肚皮手写画布 */
export function NaiwaFlyingSquirrelTextarea({
  defaultValue = '四只挖煤爪被拽向四个角，整张大白肚皮摊平给你当草稿纸写字...',
  className,
}: {
  defaultValue?: string;
  className?: string;
}) {
  const [text, setText] = useState(defaultValue);

  return (
    <div className={cn('relative w-full max-w-md aspect-[691/520] mx-auto select-none', className)}>
      <img
        src="/assets/ui-flying-squirrel-rug.png"
        alt="Flying Squirrel Belly Rug"
        className="w-full h-full object-fill block pointer-events-none drop-shadow-[0_16px_28px_rgba(165,105,10,0.28)]"
      />
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="absolute left-[21%] right-[21%] top-[33%] bottom-[26%] w-[58%] h-[41%] bg-transparent p-2 text-xs sm:text-sm font-black text-[#4A3510] placeholder:text-[#B59A6D] resize-none focus:outline-none"
      />
    </div>
  );
}

/** 3. NaiwaBellyPouchDropzone — 双手扒开袋鼠肚兜往肚皮口袋里塞文件 */
export function NaiwaBellyPouchDropzone({ className }: { className?: string }) {
  const [items, setItems] = useState(['私房零食清单.json', '2吨体重证明.pdf']);

  const stuffSnack = () => {
    const pool = ['摸鱼周报.md', '挖煤工牌.png', '量子肚腩权重.safetensors'];
    playMoltSfx('chomp');
    setItems((p) => [pool[p.length % pool.length], ...p.slice(0, 3)]);
  };

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none', className)}>
      <div
        onClick={stuffSnack}
        className="group relative w-52 h-56 cursor-pointer"
        title="点击把文件直接塞进被双手扒开的肚皮袋鼠兜里！"
      >
        <img
          src="/assets/ui-kangaroo-pouch.png"
          alt="Kangaroo Belly Pouch"
          className="w-full h-full object-contain block pointer-events-none drop-shadow-[0_12px_22px_rgba(165,105,10,0.28)] group-hover:scale-[1.03] transition-transform"
        />
        {/* File chips peeking right out of the dark marsupial belly pouch slit (y ~ 53..66%) */}
        <div className="pointer-events-none absolute left-[28%] right-[28%] top-[53%] flex flex-col items-center gap-1">
          {items.slice(0, 2).map((it, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-full bg-[#FFFDF8]/95 text-[9px] font-black text-[#4A3208] shadow truncate max-w-full"
            >
              📄 {it}
            </span>
          ))}
        </div>
      </div>
      <span className="text-xs font-black text-[#4A3510]">
        🦘 袋鼠肚兜投喂袋（点肚兜已塞入 {items.length} 件宝贝）
      </span>
    </div>
  );
}

/** 4. NaiwaPouchSecretKeyVault — 藏进肚兜深处的 API Key 密钥保险袋 */
export function NaiwaPouchSecretKeyVault({
  secret = 'sk-naiwa-9981-belly-pouch-key',
  className,
}: {
  secret?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn('inline-flex items-center gap-3.5 p-3 pr-5 rounded-[28px] bg-[#FFFDF8] border-2 border-[#ECCB74] select-none', className)}>
      <img
        src={open ? '/assets/ui-kangaroo-pouch.png' : '/assets/naiwa-stare.png'}
        alt=""
        onClick={() => {
          playMoltSfx('jaw');
          setOpen((o) => !o);
        }}
        className="w-16 h-16 object-contain cursor-pointer hover:scale-105 transition-transform"
      />
      <div>
        <div className="text-xs font-black text-[#4A3510]">
          {open ? '🔓 肚兜已扒开（密钥暴露中）：' : '🔒 API Key 已捂在肚兜深处'}
        </div>
        <code className="block text-[11px] font-mono font-bold text-[#8C6D3F] mt-0.5">
          {open ? secret : 'sk-naiwa-••••••••••••••••••••'}
        </code>
        <button
          type="button"
          onClick={() => {
            playMoltSfx('jaw');
            setOpen((o) => !o);
          }}
          className="mt-1 text-[10px] font-black text-[#D97706] underline cursor-pointer"
        >
          {open ? '合上肚兜藏好' : '扒开肚兜偷看一眼'}
        </button>
      </div>
    </div>
  );
}

/** 5. NaiwaBellyZipperDisclosure — 拉开肚皮拉链剖腹看隐藏配置 */
export function NaiwaBellyZipperDisclosure({
  secretJson = '{ "weight": "2000kg", "spikes": 0, "paws": "coal_brown" }',
  className,
}: {
  secretJson?: string;
  className?: string;
}) {
  const [unzipped, setUnzipped] = useState(false);

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none w-full max-w-xs', className)}>
      <button
        type="button"
        onClick={() => {
          playMoltSfx('twist');
          setUnzipped((u) => !u);
        }}
        className="group relative w-44 h-48 cursor-pointer focus:outline-none"
        title="点击往下拉开奶娃肚皮正中央的拉链！"
      >
        <img
          src="/assets/ui-zipper-belly.png"
          alt="Belly Zipper"
          className="w-full h-full object-contain drop-shadow-[0_12px_20px_rgba(165,105,10,0.28)] group-hover:scale-105 transition-transform"
        />
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#4A3208] text-[#FFF8E3] text-[10px] font-black whitespace-nowrap shadow">
          {unzipped ? '▲ 拉上肚皮拉链' : '▼ 拉开肚皮拉链看内脏配置'}
        </span>
      </button>
      {unzipped && (
        <pre className="w-full p-3 rounded-2xl bg-[#36260E] text-[#FFE57F] text-[11px] font-mono overflow-x-auto shadow-inner animate-molt-pop m-0">
          {secretJson}
        </pre>
      )}
    </div>
  );
}

/** 6. NaiwaDigestionVerticalSlider — 食道直通胃袋纵向消化水位推子 */
export function NaiwaDigestionVerticalSlider({
  value = 65,
  onChange,
  className,
}: {
  value?: number;
  onChange?: (n: number) => void;
  className?: string;
}) {
  const [val, setVal] = useState(value);

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none', className)}>
      <div className="relative w-36 h-60">
        <img
          src="/assets/ui-vertical-belly.png"
          alt="Vertical Belly Gauge"
          className="w-full h-full object-contain block pointer-events-none drop-shadow-[0_12px_22px_rgba(165,105,10,0.28)]"
        />
        {/* Vertical belly window sits at x=45..54%, y=31..65% */}
        <div className="pointer-events-none absolute left-[46.2%] w-[7.6%] top-[31.5%] h-[33%] rounded-full overflow-hidden bg-[#EAD8B1]/60 flex items-end">
          <div
            style={{ height: `${val}%` }}
            className="w-full bg-gradient-to-t from-[#F59E0B] via-[#FFC629] to-[#7CD4A6] rounded-full transition-all duration-150"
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
          aria-label="胃袋纵向推子"
          style={{ writingMode: 'vertical-lr', direction: 'rtl' }}
          className="absolute left-[38%] w-[24%] top-[30%] h-[36%] opacity-0 cursor-ns-resize"
        />
      </div>
      <span className="text-xs font-black text-[#4A3510]">
        🍼 胃袋纵向消化推子：{val}% 饱腹
      </span>
    </div>
  );
}

/** 7. NaiwaStomachAcidProgress — 胃液沸腾编译进度柱 */
export function NaiwaStomachAcidProgress({ className }: { className?: string }) {
  const [pct, setPct] = useState(78);

  return (
    <div
      onClick={() => {
        playMoltSfx('duang');
        setPct((p) => (p >= 100 ? 20 : Math.min(100, p + 20)));
      }}
      className={cn('inline-flex items-center gap-3 p-3 pr-5 rounded-[28px] bg-[#FFFDF8] border-2 border-[#ECCB74] cursor-pointer select-none', className)}
    >
      <div className="relative w-16 h-28 shrink-0">
        <img src="/assets/ui-vertical-belly.png" alt="" className="w-full h-full object-contain" />
        <div className="absolute left-[46%] w-[8%] top-[31.5%] h-[33%] rounded-full overflow-hidden flex items-end">
          <div
            style={{ height: `${pct}%` }}
            className="w-full bg-gradient-to-t from-[#348F64] to-[#9AE6BE] animate-pulse transition-all"
          />
        </div>
      </div>
      <div>
        <div className="text-xs font-black text-[#4A3510]">🧪 胃液消化编译进度：{pct}%</div>
        <div className="text-[10px] font-bold text-[#8C6D3F] mt-0.5">点击肚皮加速蠕动消化 Bundle</div>
      </div>
    </div>
  );
}

/** 8. NaiwaBellyTattooTagEditor — 往大白肚皮上啪啪贴纹身贴标签器 */
const TATTOOS = ['🐯 猛虎下山', '⚡ 满血复活', '💀 莫挨老子', '🍼 纯正奶娃', '🔥 零塑料'];

export function NaiwaBellyTattooTagEditor({ className }: { className?: string }) {
  const [stamped, setStamped] = useState(['🍼 纯正奶娃', '🔥 零塑料']);

  const toggle = (t: string) => {
    playMoltSfx('splat');
    setStamped((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));
  };

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none w-full max-w-sm', className)}>
      <div className="relative w-full aspect-[760/402]">
        <img src="/assets/ui-swallowed-screen.png" alt="" className="w-full h-full object-fill pointer-events-none" />
        <div className="absolute left-[20%] right-[20%] top-[30%] bottom-[28%] flex flex-wrap items-center justify-center gap-1.5 p-2 overflow-y-auto">
          {stamped.length === 0 ? (
            <span className="text-[11px] font-bold opacity-50">白花花大肚皮（点下方贴纹身贴）</span>
          ) : (
            stamped.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => toggle(t)}
                className="px-2.5 py-1 rounded-full bg-[#4A3510] text-[#FFE57F] text-[10px] font-black rotate-[-2deg] hover:scale-95 cursor-pointer shadow"
              >
                {t} ×
              </button>
            ))
          )}
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-1">
        {TATTOOS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => toggle(t)}
            className={cn(
              'px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer border',
              stamped.includes(t) ? 'bg-[#FFE484] border-[#E08900] text-[#4A3208]' : 'bg-white border-[#EAD096]'
            )}
          >
            + {t}
          </button>
        ))}
      </div>
    </div>
  );
}

/** 9. NaiwaHeartbeatMonitorBelly — 肚皮内嵌实时跳动心电图探针 */
export function NaiwaHeartbeatMonitorBelly({
  bpm = 76,
  className,
}: {
  bpm?: number;
  className?: string;
}) {
  const [fast, setFast] = useState(false);

  return (
    <div
      onClick={() => {
        playMoltSfx('duang');
        setFast((f) => !f);
      }}
      className={cn('relative w-full max-w-sm aspect-[760/402] cursor-pointer select-none mx-auto', className)}
      title="点击吓奶娃一跳让心率飙升！"
    >
      <img src="/assets/ui-swallowed-screen.png" alt="" className="w-full h-full object-fill pointer-events-none" />
      <div className="absolute left-[19%] right-[19%] top-[28.5%] bottom-[26.5%] rounded-xl bg-[#18241C] p-2.5 flex flex-col justify-between overflow-hidden">
        <div className="flex justify-between text-[10px] font-mono font-bold text-[#7CD4A6]">
          <span>♥ NAIWA_BELLY_ECG</span>
          <span>{fast ? bpm + 68 : bpm} BPM</span>
        </div>
        <svg viewBox="0 0 200 44" className="w-full h-10 stroke-[#7CD4A6]" fill="none" strokeWidth="2.5">
          <path
            d="M0 24 L35 24 L44 10 L52 38 L62 6 L72 34 L80 24 L125 24 L134 12 L142 36 L152 8 L160 24 L200 24"
            className={cn(fast && 'stroke-[#FF6B6B] animate-pulse')}
          />
        </svg>
      </div>
    </div>
  );
}

/** 10. NaiwaSixPackGridMenu — 大肥肚皮上硬画「六块腹肌」快捷九宫格启动器 */
export function NaiwaSixPackGridMenu({
  items = ['编译', '部署', '日志', '数据库', '密钥', '摸鱼'],
  onSelect,
  className,
}: {
  items?: string[];
  onSelect?: (item: string) => void;
  className?: string;
}) {
  const [picked, setPicked] = useState(items[0]);

  return (
    <div className={cn('inline-flex flex-col items-center gap-1.5 select-none', className)}>
      <div className="relative w-52 h-64">
        <img src="/assets/ui-otp-naiwa.png" alt="Six Pack Belly" className="w-full h-full object-contain pointer-events-none" />
        <div className="absolute left-[27%] right-[27%] top-[44.5%] bottom-[22.5%] grid grid-cols-2 gap-1 p-1">
          {items.slice(0, 6).map((it) => (
            <button
              key={it}
              type="button"
              onClick={() => {
                playMoltSfx('duang');
                setPicked(it);
                onSelect?.(it);
              }}
              className={cn(
                'rounded-xl text-[10px] font-black cursor-pointer transition-all border',
                picked === it
                  ? 'bg-gradient-to-b from-[#FFE57F] to-[#FFA800] text-[#4A3208] border-[#D98600] shadow-sm scale-105'
                  : 'bg-[#F8EAD0]/90 text-[#6E5023] border-[#E5C683] hover:bg-[#FFEFC2]'
              )}
            >
              {it}
            </button>
          ))}
        </div>
      </div>
      <span className="text-xs font-black text-[#4A3510]">
        💪 伪造六块腹肌应用启动器（当前腹肌：{picked}）
      </span>
    </div>
  );
}

/** 11. NaiwaNavelLintCleaner — 抠漩涡肚脐眼清缓存垃圾释放器 */
export function NaiwaNavelLintCleaner({ className }: { className?: string }) {
  const [cleanedMb, setCleanedMb] = useState(0);

  return (
    <button
      type="button"
      onClick={() => {
        playMoltSfx('boing');
        setCleanedMb((m) => m + 128);
      }}
      className={cn(
        'group inline-flex items-center gap-3 p-2.5 pr-5 rounded-[28px] bg-[#FFFDF8] border-2 border-[#ECCB74] cursor-pointer select-none text-left',
        className
      )}
    >
      <img
        src="/assets/ui-navel-portal.png"
        alt="Navel Lint"
        className="w-20 h-14 object-contain group-active:rotate-12 transition-transform"
      />
      <div>
        <div className="text-xs font-black text-[#4A3510]">
          🌀 抠肚脐眼清垃圾：{cleanedMb === 0 ? '点此抠出陈年缓存' : `已抠出 ${cleanedMb} MB 肚脐灰！`}
        </div>
        <div className="text-[10px] font-bold text-[#8C6D3F]">注意：抠太猛容易漏气</div>
      </div>
    </button>
  );
}

/** 12. NaiwaNavelDialLock — 拧漩涡肚脐眼保险柜密码盘 */
export function NaiwaNavelDialLock({ className }: { className?: string }) {
  const [angle, setAngle] = useState(0);
  const unlocked = angle >= 270;

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none', className)}>
      <button
        type="button"
        onClick={() => {
          playMoltSfx(angle + 90 >= 270 ? 'laugh' : 'twist');
          setAngle((a) => (a >= 270 ? 0 : a + 90));
        }}
        className="relative w-40 cursor-pointer focus:outline-none"
      >
        <img src="/assets/ui-navel-portal.png" alt="" className="w-full h-auto block" />
        <span
          style={{ transform: `translate(-50%, -50%) rotate(${angle}deg)` }}
          className="absolute left-1/2 top-[52%] w-8 h-8 rounded-full border-2 border-dashed border-[#4A3208] flex items-start justify-center transition-transform duration-200"
        >
          <span className="w-1.5 h-2 rounded-full bg-[#D9381E] -mt-1" />
        </span>
      </button>
      <span className="text-xs font-black text-[#4A3510]">
        {unlocked ? '🔓 咔哒！肚脐眼金库已拧开 (270°)' : `🔐 顺时针拧肚脐眼开锁 (${angle}°/270°)`}
      </span>
    </div>
  );
}

/** 13. NaiwaXRayRibcageInspector — 鼠标移上肚皮透视偷看肚里吞的私货 X 光片 */
export function NaiwaXRayRibcageInspector({ className }: { className?: string }) {
  const [xray, setXray] = useState(false);

  return (
    <div
      onMouseEnter={() => setXray(true)}
      onMouseLeave={() => setXray(false)}
      onClick={() => setXray((x) => !x)}
      className={cn('relative inline-flex flex-col items-center gap-1.5 cursor-crosshair select-none', className)}
    >
      <div className="relative w-44 h-52">
        <img src="/assets/ui-otp-naiwa.png" alt="" className="w-full h-full object-contain" />
        <div
          className={cn(
            'absolute left-[25%] right-[25%] top-[43%] bottom-[21%] rounded-2xl flex flex-col items-center justify-center p-2 text-center transition-all duration-200',
            xray ? 'bg-[#091E26] text-[#00F0FF] shadow-[0_0_16px_rgba(0,240,255,0.45)]' : 'bg-transparent text-[#8C6D3F]'
          )}
        >
          {xray ? (
            <>
              <span className="text-[10px] font-mono font-black">☢ X-RAY SCAN</span>
              <span className="text-[10px] font-mono mt-1">🍗 炸鸡×3 · 🐛 Bug×0</span>
            </>
          ) : (
            <span className="text-[10px] font-black">悬停拍肚皮 X 光</span>
          )}
        </div>
      </div>
    </div>
  );
}

/** 14. NaiwaBellyClipboardToast — 从袋鼠肚兜往外抽历史剪贴板小纸条 */
export function NaiwaBellyClipboardToast({ className }: { className?: string }) {
  const clips = ['npx skills add yushui2022/Molt-UI', 'npm run dev', 'skin="naiwa"'];
  const [copied, setCopied] = useState<string | null>(null);

  return (
    <div className={cn('inline-flex items-center gap-3 p-3 rounded-[28px] bg-[#FFFDF8] border-2 border-[#ECCB74] select-none', className)}>
      <img src="/assets/ui-kangaroo-pouch.png" alt="" className="w-16 h-16 object-contain shrink-0" />
      <div className="space-y-1">
        <div className="text-[11px] font-black text-[#4A3510]">📋 肚兜剪贴板纸条（点击即复制）：</div>
        <div className="flex flex-wrap gap-1">
          {clips.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(c);
                playMoltSfx('pop');
                setCopied(c);
              }}
              className="px-2 py-0.5 rounded-full bg-[#FFF2C2] hover:bg-[#FFE074] text-[10px] font-mono font-bold text-[#4A3208] cursor-pointer"
            >
              {copied === c ? '✅ 已掏出' : c}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/** 15. NaiwaPregnantBatchQueue — 揣崽式并发任务肚（任务越多肚子越宽！） */
export function NaiwaPregnantBatchQueue({ className }: { className?: string }) {
  const [jobs, setJobs] = useState(3);
  const scaleX = 0.92 + jobs * 0.07;

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none', className)}>
      <img
        src="/assets/naiwa-stare.png"
        alt="Pregnant Queue Belly"
        style={{ transform: `scaleX(${scaleX})` }}
        className="w-28 h-36 object-contain transition-transform duration-200 drop-shadow"
      />
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            playMoltSfx('poot');
            setJobs((j) => Math.max(0, j - 1));
          }}
          className="px-2.5 py-0.5 rounded-full bg-[#FFF0B8] text-xs font-black text-[#5C4014] cursor-pointer"
        >
          − 卸货 1 个
        </button>
        <span className="text-xs font-black text-[#4A3510]">肚里揣着 {jobs} 个任务</span>
        <button
          type="button"
          onClick={() => {
            playMoltSfx('boing');
            setJobs((j) => Math.min(8, j + 1));
          }}
          className="px-2.5 py-0.5 rounded-full bg-[#FFC629] text-xs font-black text-[#4A3208] cursor-pointer"
        >
          + 再塞 1 个
        </button>
      </div>
    </div>
  );
}

/** 16. NaiwaBellyTerminalConsole — 生吞进肚子里的可交互命令行终端 */
export function NaiwaBellyTerminalConsole({ className }: { className?: string }) {
  const [lines, setLines] = useState(['$ naiwa --check-spikes', '0 spikes found. 100% pure bald Naiwa!']);
  const [cmd, setCmd] = useState('');

  const run = () => {
    if (!cmd.trim()) return;
    playMoltSfx('pop');
    setLines((p) => [...p.slice(-2), `$ ${cmd}`, `duang~ executed "${cmd}" in belly!`]);
    setCmd('');
  };

  return (
    <div className={cn('relative w-full max-w-md aspect-[760/402] mx-auto select-none', className)}>
      <img src="/assets/ui-swallowed-screen.png" alt="" className="w-full h-full object-fill pointer-events-none" />
      <div className="absolute left-[18.8%] right-[18.8%] top-[28%] bottom-[26%] rounded-xl bg-[#23180B] text-[#FFE57F] p-2.5 font-mono text-[10px] sm:text-[11px] flex flex-col justify-between overflow-hidden">
        <div className="space-y-0.5 overflow-y-auto">
          {lines.map((l, i) => (
            <div key={i} className="truncate">{l}</div>
          ))}
        </div>
        <div className="flex items-center gap-1 border-t border-white/15 pt-1">
          <span className="text-[#7CD4A6]">&gt;</span>
          <input
            value={cmd}
            onChange={(e) => setCmd(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && run()}
            placeholder="在奶娃胃里敲命令回车..."
            className="w-full bg-transparent text-[#FFFDF8] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
