import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, FileText, Send, Sparkles, Upload, Trash2, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { playMoltSfx } from './sfx';

function playNaiwaSound(kind: 'duang' | 'laugh' | 'chomp', skin: MoltSkin) {
  playMoltSfx(kind, skin);
}

/* ============================================================================
 * 1. NaiwaCompanion — Interactive Desktop/Web Pet Widget for AI Coding Apps
 * ========================================================================== */
export type NaiwaCompanionState = 'idle' | 'thinking' | 'laughing' | 'crawling';

export function NaiwaCompanion({
  skin: skinOverride,
  state: controlledState,
  speech,
  className,
}: {
  skin?: MoltSkin;
  state?: NaiwaCompanionState;
  speech?: string;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [internalState, setInternalState] = useState<NaiwaCompanionState>('idle');
  const [pokes, setPokes] = useState(0);

  const activeState = controlledState ?? internalState;

  const STATE_META: Record<
    NaiwaCompanionState,
    { img: string; tag: string; defaultSpeech: string }
  > = {
    idle: {
      img: '/assets/naiwa-stare.png?v=3',
      tag: '捧肚待机中',
      defaultSpeech: '双手搭在大白肚皮上静静看你敲代码...',
    },
    thinking: {
      img: '/assets/naiwa-scholar.png?v=3',
      tag: '戴镜深度推理',
      defaultSpeech: '扶一下圆框眼镜，这段逻辑我觉得还能再抢救一下...',
    },
    laughing: {
      img: '/assets/naiwa-chaos.png?v=5',
      tag: '死鱼眼瞳孔地震',
      defaultSpeech: '◉_o 看到这段祖传代码，我的两个豆绿眼珠正在异步震颤...',
    },
    crawling: {
      img: '/assets/naiwa-crawl.png?v=3',
      tag: '贴地阴暗爬行',
      defaultSpeech: '正在顺着网线爬过去抓取上下文...',
    },
  };

  const meta = STATE_META[activeState];

  const cycle = () => {
    const order: NaiwaCompanionState[] = ['idle', 'thinking', 'laughing', 'crawling'];
    const next = order[(order.indexOf(activeState) + 1) % order.length];
    setInternalState(next);
    setPokes((p) => p + 1);
    playNaiwaSound(next === 'laughing' ? 'laugh' : 'duang', skin);
  };

  return (
    <div
      className={cn(
        'relative p-5 flex flex-col items-center text-center select-none transition-all',
        skin === 'naiwa' &&
          'rounded-[30px] bg-gradient-to-b from-[#FFFDF8] via-[#FFF8E3] to-[#FFEFC0] text-[#4A3510] border border-[#F0D388] shadow-[0_16px_36px_-10px_rgba(215,150,20,0.25),inset_0_2px_0_#FFF]',
        skin === 'y2k' &&
          'rounded-[2px] bg-[#080D22] text-[#E2F1FF] border-2 border-[#00F0FF] shadow-[0_0_22px_rgba(0,240,255,0.28)] font-mono',
        skin === 'slop' && 'rounded-xl bg-white text-slate-800 border border-slate-200 shadow-sm',
        className
      )}
    >
      {/* Speech Bubble */}
      <div
        className={cn(
          'relative w-full px-3.5 py-2.5 text-xs mb-3',
          skin === 'naiwa' &&
            'rounded-2xl bg-white border border-[#ECD294] font-bold text-[#5C4014] shadow-sm',
          skin === 'y2k' && 'rounded-[2px] bg-[#040714] border border-[#CCFF00]/60 text-[#CCFF00]',
          skin === 'slop' && 'rounded-lg bg-slate-50 border border-slate-200 text-slate-600'
        )}
      >
        {speech || meta.defaultSpeech}
      </div>

      {/* 3D Naiwa Sprite */}
      <div
        onClick={cycle}
        className="relative w-36 h-36 flex items-center justify-center cursor-pointer group"
        title="点击切换奶娃桌宠状态！"
      >
        <img
          src={meta.img}
          onError={(e) => {
            e.currentTarget.src = '/assets/naiwa-stare.png?v=2';
          }}
          alt={meta.tag}
          className={cn(
            'max-w-full max-h-full object-contain transition-transform duration-200 group-hover:scale-105 drop-shadow-[0_10px_16px_rgba(165,110,15,0.25)]',
            activeState === 'laughing' && 'animate-molt-wiggle',
            activeState === 'idle' && 'animate-molt-float'
          )}
        />
      </div>

      {/* State Switcher Pills */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
        {(['idle', 'thinking', 'laughing', 'crawling'] as NaiwaCompanionState[]).map((st) => {
          const on = activeState === st;
          const labels: Record<NaiwaCompanionState, string> = {
            idle: '呆立',
            thinking: '学者思考',
            laughing: '捂肚笑',
            crawling: '爬行',
          };
          return (
            <button
              key={st}
              type="button"
              onClick={() => {
                setInternalState(st);
                playNaiwaSound(st === 'laughing' ? 'laugh' : 'duang', skin);
              }}
              className={cn(
                'px-2.5 py-1 text-[11px] font-bold cursor-pointer transition-all',
                skin === 'naiwa' &&
                  (on
                    ? 'rounded-full bg-gradient-to-b from-[#FFE57F] to-[#FFA800] text-[#4A3208] shadow-sm'
                    : 'rounded-full bg-white/75 text-[#856638] hover:bg-white'),
                skin === 'y2k' &&
                  (on
                    ? 'rounded-[2px] bg-[#00F0FF] text-black'
                    : 'rounded-[2px] bg-[#111B3D] text-slate-300'),
                skin === 'slop' &&
                  (on ? 'rounded bg-indigo-600 text-white' : 'rounded bg-slate-100 text-slate-600')
              )}
            >
              {labels[st]}
            </button>
          );
        })}
      </div>

      {pokes > 0 && (
        <span className="mt-2 text-[10px] opacity-65">已互动 {pokes} 次 · 支持嵌入任意角落当 Web 桌宠</span>
      )}
    </div>
  );
}

/* ============================================================================
 * 2. NaiwaBellyDrum — Squishy Belly Stress-Reliever Pad (With WebAudio Duang!)
 * ========================================================================== */
export function NaiwaBellyDrum({
  skin: skinOverride,
  className,
}: {
  skin?: MoltSkin;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [hits, setHits] = useState(0);
  const [squishing, setSquishing] = useState(false);
  const [ripples, setRipples] = useState<{ id: number; label: string }[]>([]);

  const pokeBelly = () => {
    const nextHits = hits + 1;
    setHits(nextHits);
    setSquishing(true);
    setTimeout(() => setSquishing(false), 170);

    const isCombo = nextHits % 5 === 0;
    playNaiwaSound(isCombo ? 'laugh' : 'duang', skin);

    const id = Date.now() + Math.random();
    const label = isCombo ? `🔥 ${nextHits} 连击瞳孔地震！` : 'duang~ 软肚 +1';
    setRipples((prev) => [...prev.slice(-3), { id, label }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 700);
  };

  return (
    <div
      className={cn(
        'relative p-5 flex flex-col items-center justify-center text-center select-none overflow-hidden',
        skin === 'naiwa' &&
          'rounded-[30px] bg-gradient-to-b from-[#FFE680] via-[#FFD24C] to-[#F5B014] text-[#4A3208] border border-[#F5C648] shadow-[0_14px_30px_-8px_rgba(230,150,10,0.35),inset_0_2px_3px_rgba(255,255,255,0.8)]',
        skin === 'y2k' &&
          'rounded-[2px] bg-[#090F26] text-[#00F0FF] border-2 border-[#FF2A85] font-mono',
        skin === 'slop' && 'rounded-xl bg-white text-slate-800 border border-slate-200',
        className
      )}
    >
      <div className="text-xs font-black mb-2">
        {skin === 'y2k' ? 'CYBER_BASS_PAD // CLICK TO TRIGGER' : '🥁 揉肚肚解压鼓（等 AI 思考时狂戳有音效！）'}
      </div>

      {/* Big Tactile Cream Belly Circle */}
      <button
        type="button"
        onClick={pokeBelly}
        className={cn(
          'relative w-36 h-32 flex flex-col items-center justify-center cursor-pointer transition-transform duration-150 focus:outline-none',
          skin === 'naiwa' &&
            'rounded-[50%_50%_46%_46%] bg-gradient-to-b from-[#FFFDF9] via-[#FAF0D7] to-[#EFE0BE] border-2 border-[#FFF8E7] shadow-[0_10px_24px_rgba(160,100,0,0.28),inset_0_-8px_16px_rgba(200,155,80,0.25),inset_0_4px_8px_#FFFFFF]',
          skin === 'y2k' &&
            'rounded-full bg-gradient-to-b from-[#00F0FF]/30 to-[#FF2A85]/30 border-2 border-[#00F0FF] shadow-[0_0_24px_rgba(0,240,255,0.5)]',
          skin === 'slop' && 'rounded-full bg-indigo-50 border-2 border-indigo-200',
          squishing && 'scale-x-[1.14] scale-y-[0.84] translate-y-1.5'
        )}
      >
        {/* Cute smoky-brown resting paw silhouettes on sides of belly */}
        {skin === 'naiwa' && (
          <>
            <span className="pointer-events-none absolute -left-2.5 top-1/2 -translate-y-1/2 w-6 h-5 rounded-r-full bg-gradient-to-r from-[#7A5E42] to-[#5C442E] shadow-sm" />
            <span className="pointer-events-none absolute -right-2.5 top-1/2 -translate-y-1/2 w-6 h-5 rounded-l-full bg-gradient-to-l from-[#7A5E42] to-[#5C442E] shadow-sm" />
          </>
        )}

        <span className="text-lg font-black">duang~</span>
        <span className="text-[11px] opacity-75 font-bold mt-0.5">已揉 {hits} 下</span>

        {ripples.map((r) => (
          <span
            key={r.id}
            className="pointer-events-none absolute -top-6 text-xs font-black text-[#7C2D12] bg-white/90 px-2.5 py-0.5 rounded-full shadow animate-bounce whitespace-nowrap"
          >
            {r.label}
          </span>
        ))}
      </button>

      <div className="mt-2.5 text-[11px] font-bold opacity-80">
        每满 5 连击触发一次灵魂震颤合成音
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. NaiwaFoodDropzone — Feed-the-Belly Drag & Drop File Uploader
 * ========================================================================== */
export function NaiwaFoodDropzone({
  skin: skinOverride,
  onFilesChange,
  className,
}: {
  skin?: MoltSkin;
  onFilesChange?: (files: { name: string; sizeLabel: string }[]) => void;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [dragging, setDragging] = useState(false);
  const [fedFiles, setFedFiles] = useState<{ name: string; sizeLabel: string }[]>([
    { name: '奶娃大肚肚体检报告.pdf', sizeLabel: '2.0 TB (体重2吨)' },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  const ingestFiles = (list: FileList | null) => {
    if (!list || list.length === 0) return;
    const incoming = Array.from(list).map((f) => ({
      name: f.name,
      sizeLabel: `${Math.max(1, Math.round(f.size / 1024))} KB`,
    }));
    const next = [...fedFiles, ...incoming];
    setFedFiles(next);
    onFilesChange?.(next);
    playNaiwaSound('chomp', skin);
  };

  const feedSnackDemo = () => {
    const snacks = ['香脆炸鸡腿.png', '草莓奶昔配方.json', '无聊紫蓝渐变清理清单.md'];
    const pick = snacks[fedFiles.length % snacks.length];
    const next = [...fedFiles, { name: pick, sizeLabel: `${12 + fedFiles.length * 8} KB` }];
    setFedFiles(next);
    onFilesChange?.(next);
    playNaiwaSound('chomp', skin);
  };

  const isMouthOpen = dragging || fedFiles.length > 1;

  return (
    <div className={cn('w-full space-y-3', className)}>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          ingestFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          'relative flex flex-col sm:flex-row items-center justify-between gap-4 p-5 cursor-pointer transition-all',
          skin === 'naiwa' &&
            cn(
              'rounded-[28px] border-2 border-dashed',
              dragging
                ? 'bg-[#FFF3C4] border-[#F59E0B] scale-[1.01]'
                : 'bg-[#FFFDF8] border-[#E8C97D] hover:bg-[#FFF9E6] hover:border-[#F5B014]'
            ),
          skin === 'y2k' &&
            cn(
              'rounded-[2px] border-2 border-dashed font-mono',
              dragging ? 'bg-[#0F1E45] border-[#CCFF00]' : 'bg-[#070B1E] border-[#00F0FF]/60 hover:border-[#00F0FF]'
            ),
          skin === 'slop' && 'rounded-xl bg-white border-2 border-dashed border-slate-200 hover:bg-slate-50'
        )}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => ingestFiles(e.target.files)}
        />

        <div className="flex items-center gap-4">
          {skin !== 'slop' && (
            <img
              src={
                skin === 'y2k'
                  ? '/assets/y2k-orb.png'
                  : isMouthOpen
                  ? '/assets/naiwa-chaos.png?v=3'
                  : '/assets/naiwa-stare.png?v=3'
              }
              alt="Feed Naiwa"
              className={cn('w-16 h-16 object-contain shrink-0', dragging && 'animate-bounce')}
            />
          )}
          <div>
            <div className="text-sm font-black flex items-center gap-1.5">
              <Upload className="w-4 h-4" />
              <span>
                {dragging
                  ? '啊——张大嘴准备吞进肚肚！'
                  : skin === 'y2k'
                  ? 'DROP_FILES_INTO_CYBER_BUFFER'
                  : '拖拽文件投喂进奶娃大肚肚（点击也可选择文件）'}
              </span>
            </div>
            <p className="text-xs opacity-70 mt-1">
              已吃下 {fedFiles.length} 份文件 · 肚皮容量无限大，支持任意格式
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            feedSnackDemo();
          }}
          className={cn(
            'shrink-0 px-3.5 py-2 text-xs font-bold cursor-pointer transition-all',
            skin === 'naiwa' &&
              'rounded-full bg-gradient-to-b from-[#FFE57F] to-[#FFA800] text-[#4A3208] shadow-[0_3px_0_0_#E08900] active:translate-y-0.5',
            skin === 'y2k' && 'rounded-[2px] bg-[#00F0FF] text-black font-mono',
            skin === 'slop' && 'rounded-lg bg-indigo-600 text-white'
          )}
        >
          🍗 投喂测试零食
        </button>
      </div>

      {fedFiles.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {fedFiles.map((f, idx) => (
            <div
              key={idx}
              className={cn(
                'inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold',
                skin === 'naiwa' &&
                  'rounded-full bg-[#FFF4CC] text-[#5C4014] border border-[#EED082]',
                skin === 'y2k' && 'rounded-[2px] bg-[#0D1736] text-[#CCFF00] border border-[#00F0FF]/40 font-mono',
                skin === 'slop' && 'rounded-lg bg-slate-100 text-slate-700'
              )}
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>{f.name}</span>
              <span className="opacity-60 text-[10px]">({f.sizeLabel})</span>
              <button
                type="button"
                onClick={() => setFedFiles((prev) => prev.filter((_, i) => i !== idx))}
                className="opacity-60 hover:opacity-100 cursor-pointer"
                title="吐出来"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 4. NaiwaThoughtCloud — LLM "Thinking for 8.4s" Reasoning Chain Disclosure
 * ========================================================================== */
export function NaiwaThoughtCloud({
  skin: skinOverride,
  durationSec = 8.4,
  summary = '奶娃扶了扶圆框眼镜，揉着肚皮深度推理了',
  thoughts,
  defaultOpen = true,
  className,
}: {
  skin?: MoltSkin;
  durationSec?: number;
  summary?: string;
  thoughts: string[];
  defaultOpen?: boolean;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      className={cn(
        'overflow-hidden transition-all',
        skin === 'naiwa' &&
          'rounded-[26px] bg-gradient-to-b from-[#FFFDF9] to-[#FFF6DC] border border-[#EFD595] shadow-[0_8px_22px_-6px_rgba(210,150,25,0.18)]',
        skin === 'y2k' && 'rounded-[2px] bg-[#060B1E] border border-[#00F0FF]/60 font-mono',
        skin === 'slop' && 'rounded-xl bg-slate-50 border border-slate-200',
        className
      )}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {skin === 'naiwa' && (
            <img
              src="/assets/naiwa-scholar.png?v=3"
              onError={(e) => {
                e.currentTarget.src = '/assets/naiwa-stare.png?v=2';
              }}
              alt="Scholar Naiwa"
              className="w-9 h-9 object-contain shrink-0"
            />
          )}
          <div className="text-xs font-bold truncate">
            {skin === 'y2k' ? (
              <span className="text-[#00F0FF]">
                ⚡ COGNITIVE_TRACE // {durationSec}s ELAPSED
              </span>
            ) : (
              <span>
                {summary} <span className="text-[#D97706]">{durationSec} 秒</span>
              </span>
            )}
          </div>
        </div>
        <ChevronDown className={cn('w-4 h-4 shrink-0 transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <div
          className={cn(
            'px-4 pb-4 pt-2 space-y-2 text-xs border-t',
            skin === 'naiwa' && 'border-[#F3E1B2] text-[#6E5023]',
            skin === 'y2k' && 'border-[#1B2B5E] text-[#CCFF00]',
            skin === 'slop' && 'border-slate-200 text-slate-600'
          )}
        >
          {thoughts.map((t, idx) => (
            <div key={idx} className="flex items-start gap-2 leading-relaxed">
              <span className="opacity-55 font-mono shrink-0">{idx + 1}.</span>
              <span>{t}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 5. NaiwaPeeker — Card / Viewport Edge-Gripping Peeking Mascot Easter Egg
 * ========================================================================== */
export function NaiwaPeeker({
  skin: skinOverride,
  caption = '暗中观察你写的代码...',
  className,
}: {
  skin?: MoltSkin;
  caption?: string;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [popped, setPopped] = useState(false);

  return (
    <div
      className={cn(
        'relative pt-4 select-none',
        className
      )}
    >
      {/* Peeking Naiwa with toasted paws gripping right over the front of the card ledge! */}
      <div
        onClick={() => {
          setPopped((p) => !p);
          playNaiwaSound(!popped ? 'laugh' : 'duang', skin);
        }}
        className={cn(
          'relative mx-auto w-fit flex flex-col items-center cursor-pointer transition-transform duration-300',
          popped ? 'z-30 -mb-2 translate-y-0' : 'z-30 -mb-3.5 hover:-translate-y-1'
        )}
        title="点一下把扒边探头的奶娃揪出来！"
      >
        <span
          className={cn(
            'mb-1.5 px-3 py-1 text-[11px] font-bold transition-opacity',
            skin === 'naiwa' && 'rounded-full bg-[#4A3510] text-[#FFF8E3] shadow',
            skin === 'y2k' && 'rounded-[2px] bg-[#00F0FF] text-black font-mono',
            skin === 'slop' && 'rounded bg-slate-800 text-white'
          )}
        >
          {popped ? '◉_o 被你逮到暗中观察了！！' : caption}
        </span>
        <img
          src={
            skin === 'y2k'
              ? '/assets/y2k-star.png'
              : popped
              ? '/assets/naiwa-chaos.png?v=4'
              : '/assets/naiwa-peek.png?v=4'
          }
          onError={(e) => {
            e.currentTarget.src = '/assets/naiwa-stare.png?v=2';
          }}
          alt="Peeking Naiwa"
          className="w-32 h-28 object-contain drop-shadow-[0_6px_12px_rgba(160,110,15,0.28)]"
        />
      </div>

      {/* Ledge Bar */}
      <div
        className={cn(
          'relative z-20 p-4 pt-5 text-center text-xs font-bold',
          skin === 'naiwa' &&
            'rounded-2xl bg-gradient-to-b from-[#FFFFFF] to-[#FFF5D6] border border-[#EED28C] text-[#5C4014] shadow-sm',
          skin === 'y2k' && 'rounded-[2px] bg-[#0C132E] border-t-2 border-[#00F0FF] text-[#E2F1FF] font-mono',
          skin === 'slop' && 'rounded-xl bg-white border border-slate-200 text-slate-700'
        )}
      >
        👆 两只挖煤小爪正扒在这张卡片边沿上！点它一下试试
      </div>
    </div>
  );
}

/* ============================================================================
 * 6. NaiwaMoodSelector — 5-Stage Mental State CSAT / Daily Mood Check-in
 * ========================================================================== */
const NAIWA_MOODS = [
  { id: 'deadpan', img: '/assets/ui-knob-head.png', face: '01', label: '捧肚呆立', sub: '内心毫无波澜' },
  { id: 'confused', img: '/assets/ui-mutant-threeeye.png', face: '02', label: '三眼问号', sub: '需求没看明白' },
  { id: 'scholar', img: '/assets/naiwa-scholar.png', face: '03', label: '戴镜严谨', sub: '疯狂推导中' },
  { id: 'flat', img: '/assets/ui-pancake-idle.png', face: '04', label: '趴地摆烂', sub: '已老实求放过' },
  { id: 'hilarious', img: '/assets/naiwa-chaos.png', face: '05', label: '瞳孔地震', sub: '灵魂原地出窍' },
];

export function NaiwaMoodSelector({
  skin: skinOverride,
  value,
  onChange,
  className,
}: {
  skin?: MoltSkin;
  value?: string;
  onChange?: (moodId: string) => void;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [internal, setInternal] = useState('hilarious');
  const current = value ?? internal;

  return (
    <div className={cn('grid grid-cols-2 sm:grid-cols-5 gap-2 w-full', className)}>
      {NAIWA_MOODS.map((m) => {
        const active = current === m.id;
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setInternal(m.id);
              onChange?.(m.id);
              playNaiwaSound(m.id === 'hilarious' ? 'laugh' : 'duang', skin);
            }}
            className={cn(
              'flex flex-col items-center justify-center p-3 text-center cursor-pointer transition-all',
              skin === 'naiwa' &&
                cn(
                  'rounded-2xl border',
                  active
                    ? 'bg-gradient-to-b from-[#FFE57F] via-[#FFC928] to-[#FFA800] text-[#4A3208] border-[#F5B81C] shadow-[0_6px_16px_rgba(240,155,10,0.32)] -translate-y-0.5'
                    : 'bg-[#FFFDF8] text-[#5C4014] border-[#EFE0B9] hover:bg-[#FFF6DC]'
                ),
              skin === 'y2k' &&
                cn(
                  'rounded-[2px] border font-mono',
                  active
                    ? 'bg-[#00F0FF] text-black border-white shadow-[0_0_12px_#00F0FF]'
                    : 'bg-[#080E24] text-[#94A3B8] border-[#24356B] hover:text-white'
                ),
              skin === 'slop' &&
                cn(
                  'rounded-xl border',
                  active ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'
                )
            )}
          >
            {skin === 'naiwa' ? (
              <img
                src={m.img}
                alt={m.label}
                className={cn(
                  'w-10 h-10 object-contain drop-shadow-sm transition-transform duration-150',
                  active && 'scale-110'
                )}
              />
            ) : (
              <span className="text-base font-black font-mono">{m.face}</span>
            )}
            <span className="text-xs font-bold mt-1">{m.label}</span>
            <span className="text-[10px] opacity-75 mt-0.5">{m.sub}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 7. NaiwaLaughMeter — Semicircular Hysterical Laugh / Mental Load Gauge
 * ========================================================================== */
export function NaiwaLaughMeter({
  skin: skinOverride,
  value = 82,
  label = '今日精神离体与瞳孔地震浓度',
  className,
}: {
  skin?: MoltSkin;
  value?: number;
  label?: string;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [level, setLevel] = useState(value);
  const clamped = Math.max(0, Math.min(100, level));

  const statusText =
    clamped < 30
      ? '呆滞木鸡 (—_—)'
      : clamped < 65
      ? '眼珠微颤 (⊙_☉)'
      : clamped < 90
      ? '瞳孔地震 (◉_o)'
      : '灵魂原地出窍！！';

  // SVG Semicircle arc (radius 64, circumference half = pi * 64 ≈ 201)
  const arcLen = 201;
  const dashOffset = arcLen - (clamped / 100) * arcLen;

  return (
    <div
      className={cn(
        'p-5 flex flex-col items-center text-center',
        skin === 'naiwa' &&
          'rounded-[28px] bg-[#FFFDF8] border border-[#EFD696] shadow-[0_10px_26px_-8px_rgba(215,150,20,0.18)]',
        skin === 'y2k' && 'rounded-[2px] bg-[#070C1F] border border-[#00F0FF]/60 font-mono',
        skin === 'slop' && 'rounded-xl bg-white border border-slate-200',
        className
      )}
    >
      <div className="text-xs font-bold opacity-75 mb-1">{label}</div>

      <div className="relative w-44 h-28 flex items-end justify-center">
        <svg viewBox="0 0 160 95" className="w-full h-full overflow-visible">
          <path
            d="M 16 82 A 64 64 0 0 1 144 82"
            fill="none"
            stroke={skin === 'y2k' ? '#18244D' : '#F6E7C1'}
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M 16 82 A 64 64 0 0 1 144 82"
            fill="none"
            stroke={skin === 'y2k' ? '#00F0FF' : skin === 'slop' ? '#4F46E5' : '#FFB800'}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={arcLen}
            strokeDashoffset={dashOffset}
            className="transition-all duration-300"
          />
        </svg>
        <div className="absolute bottom-1 flex flex-col items-center">
          <span className="text-2xl font-black">{clamped}%</span>
          <span className="text-[11px] font-bold opacity-80">{statusText}</span>
        </div>
      </div>

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => setLevel((l) => Math.max(10, l - 25))}
          className={cn(
            'px-3 py-1 text-xs font-bold cursor-pointer',
            skin === 'naiwa' && 'rounded-full bg-[#FFF2C2] text-[#5C4014]',
            skin === 'y2k' && 'rounded-[2px] bg-[#121D42] text-[#00F0FF]',
            skin === 'slop' && 'rounded bg-slate-100 text-slate-700'
          )}
        >
          冷静 -25%
        </button>
        <button
          type="button"
          onClick={() => {
            setLevel((l) => Math.min(100, l + 25));
            playNaiwaSound('laugh', skin);
          }}
          className={cn(
            'px-3 py-1 text-xs font-bold cursor-pointer',
            skin === 'naiwa' && 'rounded-full bg-gradient-to-b from-[#FFE57F] to-[#FFA800] text-[#4A3208]',
            skin === 'y2k' && 'rounded-[2px] bg-[#FF2A85] text-white',
            skin === 'slop' && 'rounded bg-indigo-600 text-white'
          )}
        >
          戳笑穴 +25%
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 8. NaiwaStampCard — 3D Perspective-Tilt "Naiwa University / Belly Architect" ID Pass
 * ========================================================================== */
export function NaiwaStampCard({
  skin: skinOverride,
  memberName = 'Orlando Liu',
  roleTitle = '首席揉肚架构师 · 死鱼眼抽象学院',
  serialNo = 'NW-2026-0001',
  className,
}: {
  skin?: MoltSkin;
  memberName?: string;
  roleTitle?: string;
  serialNo?: string;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ rx: -py * 12, ry: px * 14 });
      }}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className={cn(
        'relative p-5 select-none transition-transform duration-150 overflow-hidden',
        skin === 'naiwa' &&
          'rounded-[28px] bg-gradient-to-br from-[#FFFDF7] via-[#FFF4CE] to-[#FFE28A] text-[#4A3510] border border-[#ECCB72] shadow-[0_18px_38px_-10px_rgba(205,140,15,0.32),inset_0_2px_0_#FFF]',
        skin === 'y2k' &&
          'rounded-[4px] bg-gradient-to-br from-[#0B132E] via-[#190D3A] to-[#061A2E] text-[#E2F1FF] border-2 border-[#00F0FF] shadow-[0_0_26px_rgba(0,240,255,0.35)] font-mono',
        skin === 'slop' && 'rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-md',
        className
      )}
    >
      <div className="flex items-center justify-between text-[10px] font-black tracking-wider uppercase opacity-75 mb-3">
        <span>{skin === 'y2k' ? 'MILLENNIUM_CITIZEN_PASS' : '🍼 奶娃宇宙官方通行证 · NAIWA PASS'}</span>
        <span className="font-mono">{serialNo}</span>
      </div>

      <div className="flex items-center gap-4">
        <div
          className={cn(
            'w-20 h-20 shrink-0 flex items-center justify-center overflow-hidden',
            skin === 'naiwa' && 'rounded-2xl bg-white/85 border border-[#EED082] shadow-inner',
            skin === 'y2k' && 'rounded-[2px] bg-[#040714] border border-[#FF2A85]',
            skin === 'slop' && 'rounded-xl bg-slate-100'
          )}
        >
          <img
            src={skin === 'y2k' ? '/assets/y2k-orb.png' : '/assets/naiwa-scholar.png?v=3'}
            onError={(e) => {
              e.currentTarget.src = '/assets/naiwa-stare.png?v=2';
            }}
            alt="ID Portrait"
            className="w-16 h-16 object-contain"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-lg font-black truncate">{memberName}</div>
          <div className="text-xs font-bold opacity-80 mt-0.5">{roleTitle}</div>
          <div className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-[#4FB383]/20 text-[#1F6642] border border-[#4FB383]/40">
            <Sparkles className="w-3 h-3" />
            <span>挖煤手脚防伪认证 · 移动鼠标体验 3D 视差</span>
          </div>
        </div>
      </div>

      {/* Stamp Seal */}
      <div
        className={cn(
          'pointer-events-none absolute -bottom-2 right-3 px-2.5 py-1 -rotate-12 text-[10px] font-black uppercase border-2',
          skin === 'naiwa' && 'rounded-xl border-[#D9534F]/55 text-[#C9302C]/70',
          skin === 'y2k' && 'border-[#CCFF00]/70 text-[#CCFF00]/80',
          skin === 'slop' && 'border-indigo-300 text-indigo-500 rounded'
        )}
      >
        APPROVED · 精神超前
      </div>
    </div>
  );
}

/* ============================================================================
 * 9. NaiwaDanmaku — Live Multi-Lane Floating Meme Bullet-Comment Wall
 * ========================================================================== */
export function NaiwaDanmaku({
  skin: skinOverride,
  initialBullets = [
    '我的大肚肚，真的很酷酷！！',
    '哈哈哈哈哈谁把紫蓝渐变全蜕掉了',
    '挖煤小手在线敲 Rust 代码',
    '身高一米八，体重整两吨 🍼',
    '扶我起来我还能再揉十下肚皮',
    '千禧年 Y2K 和奶娃居然毫无违和感',
  ],
  className,
}: {
  skin?: MoltSkin;
  initialBullets?: string[];
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [bullets, setBullets] = useState(initialBullets);
  const [draft, setDraft] = useState('');

  const fire = () => {
    if (!draft.trim()) return;
    setBullets((prev) => [draft.trim(), ...prev]);
    setDraft('');
    playNaiwaSound('duang', skin);
  };

  const row1 = bullets.filter((_, i) => i % 2 === 0);
  const row2 = bullets.filter((_, i) => i % 2 === 1);

  return (
    <div
      className={cn(
        'p-4 space-y-3 overflow-hidden',
        skin === 'naiwa' && 'rounded-[26px] bg-[#FFF8E2] border border-[#EED28C]',
        skin === 'y2k' && 'rounded-[2px] bg-[#05091A] border border-[#00F0FF]/60 font-mono',
        skin === 'slop' && 'rounded-xl bg-slate-50 border border-slate-200',
        className
      )}
    >
      <div className="space-y-2 overflow-hidden py-1">
        {[row1, row2].map((lane, lIdx) => (
          <div key={lIdx} className="flex w-max animate-molt-marquee whitespace-nowrap gap-3">
            {[...lane, ...lane, ...lane].map((b, idx) => (
              <span
                key={idx}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3.5 py-1 text-xs font-bold',
                  skin === 'naiwa' &&
                    'rounded-full bg-white text-[#4A3510] border border-[#ECD08B] shadow-sm',
                  skin === 'y2k' &&
                    'rounded-[2px] bg-[#0F1A3D] text-[#CCFF00] border border-[#00F0FF]/50',
                  skin === 'slop' && 'rounded-full bg-white text-slate-700 border border-slate-200'
                )}
              >
                <span>🍼</span>
                <span>{b}</span>
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') fire();
          }}
          placeholder="发一条奶言奶语弹幕飞过去..."
          className={cn(
            'flex-1 px-3.5 py-2 text-xs focus:outline-none',
            skin === 'naiwa' && 'rounded-full bg-white border border-[#E8CA82] text-[#4A3510] font-bold',
            skin === 'y2k' && 'rounded-[2px] bg-[#030612] border border-[#00F0FF]/60 text-[#CCFF00]',
            skin === 'slop' && 'rounded-lg bg-white border border-slate-200 text-slate-800'
          )}
        />
        <button
          type="button"
          onClick={fire}
          className={cn(
            'inline-flex items-center gap-1 px-4 py-2 text-xs font-bold cursor-pointer',
            skin === 'naiwa' &&
              'rounded-full bg-gradient-to-b from-[#FFE57F] to-[#FFA800] text-[#4A3208] shadow-[0_2.5px_0_0_#E08900]',
            skin === 'y2k' && 'rounded-[2px] bg-[#00F0FF] text-black',
            skin === 'slop' && 'rounded-lg bg-indigo-600 text-white'
          )}
        >
          <Send className="w-3 h-3" />
          <span>发射弹幕</span>
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 10. NaiwaBellyCheck — Playful "Poke Belly 3 Times to Unlock" Micro-Gate
 * ========================================================================== */
export function NaiwaBellyCheck({
  skin: skinOverride,
  targetPokes = 3,
  onUnlocked,
  className,
}: {
  skin?: MoltSkin;
  targetPokes?: number;
  onUnlocked?: () => void;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [count, setCount] = useState(0);
  const unlocked = count >= targetPokes;

  const handleStep = () => {
    if (unlocked) {
      setCount(0);
      return;
    }
    const next = count + 1;
    setCount(next);
    if (next >= targetPokes) {
      playNaiwaSound('laugh', skin);
      onUnlocked?.();
    } else {
      playNaiwaSound('duang', skin);
    }
  };

  return (
    <div
      onClick={handleStep}
      className={cn(
        'flex items-center justify-between gap-3 px-4 py-3 cursor-pointer select-none transition-all',
        skin === 'naiwa' &&
          cn(
            'rounded-2xl border',
            unlocked
              ? 'bg-gradient-to-r from-[#E6F8EE] to-[#D2F2E0] border-[#8CD4AE] text-[#1D5E3C]'
              : 'bg-[#FFFDF8] border-[#EAD096] text-[#4A3510] hover:bg-[#FFF7DE]'
          ),
        skin === 'y2k' &&
          cn(
            'rounded-[2px] border font-mono',
            unlocked ? 'bg-[#092218] border-[#CCFF00] text-[#CCFF00]' : 'bg-[#080D22] border-[#00F0FF]/60 text-[#E2F1FF]'
          ),
        skin === 'slop' && 'rounded-xl bg-white border border-slate-200 text-slate-800',
        className
      )}
    >
      <div className="flex items-center gap-3">
        {unlocked ? (
          <CheckCircle2 className="w-6 h-6 shrink-0 text-[#348F64]" />
        ) : (
          <img
            src="/assets/naiwa-stare.png?v=3"
            alt="Poke Check"
            className="w-8 h-8 object-contain shrink-0"
          />
        )}
        <div>
          <div className="text-xs font-black">
            {unlocked
              ? '核验通过：确认是有抽象灵魂的真实人类！(◉_◉)'
              : `趣味灵魂核验：请连续戳 ${targetPokes} 下奶娃肚肚 (${count}/${targetPokes})`}
          </div>
          <div className="text-[10px] opacity-70">
            {unlocked ? '点击可重置体验' : '适合彩蛋解锁、彩蛋表单提交与趣味互动开关'}
          </div>
        </div>
      </div>

      <span
        className={cn(
          'px-2.5 py-1 text-[11px] font-bold shrink-0',
          skin === 'naiwa' && 'rounded-full bg-[#FFE484] text-[#4A3208]',
          skin === 'y2k' && 'rounded-[2px] bg-[#00F0FF] text-black',
          skin === 'slop' && 'rounded bg-slate-100 text-slate-700'
        )}
      >
        {unlocked ? '已解锁' : '戳一下'}
      </span>
    </div>
  );
}
