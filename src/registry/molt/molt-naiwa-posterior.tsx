import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { playMoltSfx } from './sfx';

/* ============================================================================
 * MODULE 6: TWIN BUTT-CHEEKS, MOUTH-BLOWN BUBBLES, POOT CLOUDS & COLONY (15)
 * ========================================================================== */

/** 1. NaiwaButtCheekSegmented — 拍左屁股瓣 / 拍右屁股瓣双模分段开关 */
export function NaiwaButtCheekSegmented({
  leftOption = '左臀：预览',
  rightOption = '右臀：源码',
  className,
}: {
  leftOption?: string;
  rightOption?: string;
  className?: string;
}) {
  const [side, setSide] = useState<'left' | 'right'>('left');

  return (
    <div className={cn('inline-flex flex-col items-center gap-1.5 select-none', className)}>
      <div className="relative w-52 h-40">
        <img
          src="/assets/ui-twin-butt-cheeks.png"
          alt="Twin Butt Cheeks Toggle"
          className={cn(
            'w-full h-full object-contain block pointer-events-none drop-shadow-[0_12px_20px_rgba(165,105,10,0.28)] transition-transform duration-150',
            side === 'left' ? '-rotate-2' : 'rotate-2'
          )}
        />
        {/* Left Butt Cheek Hitbox */}
        <button
          type="button"
          onClick={() => {
            playMoltSfx('splat');
            setSide('left');
          }}
          className={cn(
            'absolute left-[11%] top-[16%] w-[38%] h-[56%] rounded-full flex items-center justify-center cursor-pointer transition-all focus:outline-none',
            side === 'left'
              ? 'bg-white/30 ring-2 ring-[#D9381E]/55 scale-[1.03]'
              : 'hover:bg-white/15'
          )}
        >
          <span className="px-2 py-0.5 rounded-full bg-[#FFFDF8]/90 text-[10px] font-black text-[#4A3208] shadow">
            {leftOption}
          </span>
        </button>

        {/* Right Butt Cheek Hitbox */}
        <button
          type="button"
          onClick={() => {
            playMoltSfx('splat');
            setSide('right');
          }}
          className={cn(
            'absolute right-[11%] top-[16%] w-[38%] h-[56%] rounded-full flex items-center justify-center cursor-pointer transition-all focus:outline-none',
            side === 'right'
              ? 'bg-white/30 ring-2 ring-[#D9381E]/55 scale-[1.03]'
              : 'hover:bg-white/15'
          )}
        >
          <span className="px-2 py-0.5 rounded-full bg-[#FFFDF8]/90 text-[10px] font-black text-[#4A3208] shadow">
            {rightOption}
          </span>
        </button>
      </div>
      <span className="text-xs font-black text-[#4A3510]">
        🍑 双臀瓣分段控制器（拍哪瓣选哪边！）
      </span>
    </div>
  );
}

/** 2. NaiwaButtBongoPad — 左右翘臀双声道邦戈鼓打击垫 */
export function NaiwaButtBongoPad({ className }: { className?: string }) {
  const [hit, setHit] = useState<'L' | 'R' | null>(null);
  const [combo, setCombo] = useState(0);

  const slap = (s: 'L' | 'R') => {
    playMoltSfx(s === 'L' ? 'stomp' : 'duang');
    setHit(s);
    setCombo((c) => c + 1);
    setTimeout(() => setHit(null), 150);
  };

  return (
    <div className={cn('inline-flex flex-col items-center gap-1.5 select-none', className)}>
      <div className="relative w-48 h-36">
        <img
          src="/assets/ui-twin-butt-cheeks.png"
          alt="Butt Bongo"
          className={cn(
            'w-full h-full object-contain transition-transform duration-100',
            hit === 'L' && 'scale-x-105 -rotate-3',
            hit === 'R' && 'scale-x-105 rotate-3'
          )}
        />
        <button
          type="button"
          onPointerDown={() => slap('L')}
          className="absolute left-[6%] top-[8%] w-[43%] h-[68%] rounded-full cursor-pointer flex items-center justify-center text-[10px] font-black text-[#5C3D08]"
        >
          拍低音臀
        </button>
        <button
          type="button"
          onPointerDown={() => slap('R')}
          className="absolute right-[6%] top-[8%] w-[43%] h-[68%] rounded-full cursor-pointer flex items-center justify-center text-[10px] font-black text-[#5C3D08]"
        >
          拍高音臀
        </button>
      </div>
      <span className="text-xs font-black text-[#4A3510]">🪘 翘臀邦戈鼓连击：{combo} 拍</span>
    </div>
  );
}

/** 3. NaiwaBlownBubbleChat — 嘴里直接吹出奶白泡泡糖的真·一体式聊天气泡 */
export function NaiwaBlownBubbleChat({
  message = '我不是头像配个方框——这整个气泡都是我嘴里吹出来的泡泡糖！',
  sender = '吹泡奶娃 Agent',
  className,
}: {
  message?: string;
  sender?: string;
  className?: string;
}) {
  return (
    <div className={cn('relative w-full max-w-md select-none', className)}>
      <img
        src="/assets/ui-mouth-bubble.png"
        alt="Mouth Blown Speech Bubble"
        className="w-full h-auto block pointer-events-none drop-shadow-[0_12px_22px_rgba(165,105,10,0.26)]"
      />
      {/* Text seated directly inside the 3D cream bubble blown from Naiwa's mouth (left 40..94%, top 14..74%) */}
      <div className="absolute left-[41%] right-[7%] top-[14%] bottom-[26%] flex flex-col justify-center overflow-y-auto px-2">
        <span className="text-[10px] font-black text-[#9C7638]">{sender}</span>
        <p className="text-xs font-black text-[#4A3510] leading-snug mt-0.5 m-0">{message}</p>
      </div>
    </div>
  );
}

/** 4. NaiwaBlownBubbleTooltip — 悬停时从嘴里现吹出一个大泡泡提示 */
export function NaiwaBlownBubbleTooltip({
  tip = '呼—— 悬停就把提示吹成大泡泡！',
  className,
}: {
  tip?: string;
  className?: string;
}) {
  const [hover, setHover] = useState(false);

  return (
    <div
      onMouseEnter={() => {
        playMoltSfx('boing');
        setHover(true);
      }}
      onMouseLeave={() => setHover(false)}
      onClick={() => setHover((h) => !h)}
      className={cn('inline-flex items-center cursor-pointer select-none', className)}
    >
      <div className="relative w-64">
        <img
          src="/assets/ui-mouth-bubble.png"
          alt=""
          className={cn(
            'w-full h-auto block transition-transform duration-200 origin-left',
            hover ? 'scale-100' : 'scale-90 opacity-85'
          )}
        />
        <div className="absolute left-[41%] right-[8%] top-[16%] bottom-[26%] flex items-center justify-center text-center text-[11px] font-black text-[#4A3510]">
          {hover ? tip : '把鼠标移过来吹大泡泡'}
        </div>
      </div>
    </div>
  );
}

/** 5. NaiwaBubblePopConfirm — 戳破嘴边泡泡糖二次确认框 (Popconfirm) */
export function NaiwaBubblePopConfirm({
  question = '真要删库跑路？戳破这颗大泡泡确认！',
  onConfirm,
  className,
}: {
  question?: string;
  onConfirm?: () => void;
  className?: string;
}) {
  const [popped, setPopped] = useState(false);

  return (
    <div className={cn('inline-flex flex-col items-center select-none', className)}>
      {popped ? (
        <button
          type="button"
          onClick={() => setPopped(false)}
          className="px-4 py-2 rounded-full bg-[#FFE484] text-xs font-black text-[#4A3208] cursor-pointer"
        >
          💥 啪！泡泡已戳破确认（点此重新吹一颗）
        </button>
      ) : (
        <div className="relative w-72">
          <img src="/assets/ui-mouth-bubble.png" alt="" className="w-full h-auto block" />
          <div className="absolute left-[41%] right-[7%] top-[14%] bottom-[26%] flex flex-col items-center justify-center gap-1 text-center">
            <span className="text-[10px] font-black text-[#4A3510] leading-tight">{question}</span>
            <button
              type="button"
              onClick={() => {
                playMoltSfx('spit');
                setPopped(true);
                onConfirm?.();
              }}
              className="px-2.5 py-0.5 rounded-full bg-[#D9381E] text-white text-[10px] font-black cursor-pointer hover:scale-105"
            >
              📌 一针戳破确认
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/** 6. NaiwaPootCloudToast — 翘起 `×` 屁股噗出一大团香草屁云通知条 */
export function NaiwaPootCloudToast({
  title = '噗—— 来自 × 屁股的新鲜构建通知！',
  detail = '耗时 0.8s · 178 个奶娃肉身组件已热更新上线',
  className,
}: {
  title?: string;
  detail?: string;
  className?: string;
}) {
  const [pootCount, setPootCount] = useState(1);

  return (
    <div
      onClick={() => {
        playMoltSfx('poot');
        setPootCount((c) => c + 1);
      }}
      className={cn('relative w-full max-w-md cursor-pointer select-none group', className)}
      title="点击让它再噗出一团通知云！"
    >
      <img
        src="/assets/ui-butt-puff-cloud.png"
        alt="Butt Poot Cloud Toast"
        className="w-full h-auto block pointer-events-none drop-shadow-[0_12px_22px_rgba(165,105,10,0.26)] group-active:scale-[1.02] transition-transform"
      />
      {/* Notification content right inside the 3D cream puff cloud (left 46..91%, top 20..76%) */}
      <div className="absolute left-[47%] right-[10%] top-[22%] bottom-[24%] flex flex-col justify-center text-left">
        <div className="text-[11px] sm:text-xs font-black text-[#4A3510] leading-tight">
          {title} {pootCount > 1 ? `(×${pootCount})` : ''}
        </div>
        <div className="text-[10px] font-bold text-[#8C6D3F] mt-0.5 leading-tight">{detail}</div>
      </div>
    </div>
  );
}

/** 7. NaiwaPootTagGenerator — 戳一下翘臀噗出一颗新灵感标签生成器 */
export function NaiwaPootTagGenerator({ className }: { className?: string }) {
  const IDEAS = ['#纯秃头零背刺', '#2吨重软胶', '#挖煤打工人', '#死鱼眼哲学', '#拒绝AI塑料'];
  const [tags, setTags] = useState(['#纯秃头零背刺', '#拒绝AI塑料']);

  const tootTag = () => {
    playMoltSfx('poot');
    const next = IDEAS[tags.length % IDEAS.length];
    setTags((p) => [next, ...p.slice(0, 2)]);
  };

  return (
    <div onClick={tootTag} className={cn('relative w-full max-w-sm cursor-pointer select-none', className)}>
      <img src="/assets/ui-butt-puff-cloud.png" alt="" className="w-full h-auto block" />
      <div className="absolute left-[46%] right-[10%] top-[22%] bottom-[24%] flex flex-wrap items-center justify-center gap-1 content-center">
        {tags.map((t, i) => (
          <span key={i} className="px-2 py-0.5 rounded-full bg-[#FFE57F] text-[10px] font-black text-[#4A3208] shadow-sm">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/** 8. NaiwaExhaustRateLimiter — 429 尾气过载限流告警云 */
export function NaiwaExhaustRateLimiter({
  qps = 429,
  className,
}: {
  qps?: number;
  className?: string;
}) {
  return (
    <div className={cn('relative w-full max-w-sm select-none', className)}>
      <img src="/assets/ui-butt-puff-cloud.png" alt="" className="w-full h-auto block" />
      <div className="absolute left-[47%] right-[10%] top-[24%] bottom-[24%] flex flex-col justify-center">
        <span className="text-xs font-mono font-black text-[#B91C1C]">HTTP {qps} TOO MANY POOTS</span>
        <span className="text-[10px] font-bold text-[#6E5023] mt-0.5">请求太密把奶娃憋出内伤，请降速！</span>
      </div>
    </div>
  );
}

/** 9. NaiwaCentipedeTrainCarousel — 无头行走肚皮小火车卡片轮播条 */
export function NaiwaCentipedeTrainCarousel({
  slides = ['第1节肚皮：零黑边', '第2节肚皮：挖煤手', '第3节肚皮：纯秃头'],
  className,
}: {
  slides?: string[];
  className?: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div className={cn('inline-flex items-center gap-1 overflow-x-auto py-2 select-none', className)}>
      {slides.map((s, idx) => (
        <button
          key={s}
          type="button"
          onClick={() => {
            playMoltSfx('stomp');
            setActive(idx);
          }}
          className={cn(
            'relative w-28 h-24 shrink-0 cursor-pointer transition-all focus:outline-none',
            idx > 0 && '-ml-3',
            active === idx ? 'scale-110 z-20' : 'opacity-65 hover:opacity-90 z-10'
          )}
        >
          <img src="/assets/ui-centipede-seg.png" alt="" className="w-full h-full object-contain" />
          <span className="absolute inset-x-3 top-[26%] px-1.5 py-0.5 rounded-lg bg-white/90 text-[9px] font-black text-[#4A3208] shadow leading-tight">
            {s}
          </span>
        </button>
      ))}
    </div>
  );
}

/** 10. NaiwaFatRollProgressStack — 吃成七层米其林游泳圈磁盘占用塔 */
export function NaiwaFatRollProgressStack({
  usedGb = 5,
  maxGb = 7,
  className,
}: {
  usedGb?: number;
  maxGb?: number;
  className?: string;
}) {
  const [gb, setGb] = useState(usedGb);

  return (
    <div
      onClick={() => {
        playMoltSfx('chin');
        setGb((g) => (g >= maxGb ? 1 : g + 1));
      }}
      className={cn('inline-flex flex-col items-center gap-1.5 cursor-pointer select-none', className)}
      title="点击继续喂数据长出新的肥肉游泳圈！"
    >
      <div className="flex flex-col items-center w-40">
        {Array.from({ length: gb }, (_, i) => (
          <img
            key={i}
            src="/assets/ui-chin-roll.png"
            alt=""
            className="w-full h-7 object-fill -mt-2 first:mt-0 drop-shadow-sm animate-molt-pop"
          />
        ))}
      </div>
      <span className="text-xs font-black text-[#4A3510]">
        🍩 磁盘肥肉圈占用：{gb} / {maxGb} 层游泳圈
      </span>
    </div>
  );
}

/** 11. NaiwaHipDropSubmitModal — 从天而降泰山压顶把合同坐实盖章台 */
export function NaiwaHipDropSubmitModal({ className }: { className?: string }) {
  const [sealed, setSealed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        playMoltSfx('smash');
        setSealed((s) => !s);
      }}
      className={cn('relative inline-flex flex-col items-center pt-10 cursor-pointer select-none focus:outline-none', className)}
    >
      <img
        src="/assets/ui-hip-drop.png"
        alt="Hip Drop Seal"
        className={cn(
          'w-20 h-20 object-contain z-20 transition-all duration-200 drop-shadow',
          sealed ? 'translate-y-4 scale-x-[1.15] scale-y-[0.85]' : '-translate-y-3 animate-molt-float'
        )}
      />
      <div
        className={cn(
          'px-5 py-2.5 rounded-2xl border-2 text-xs font-black transition-all',
          sealed
            ? 'bg-[#FFE484] border-[#D98600] text-[#B91C1C] scale-x-105'
            : 'bg-[#FFFDF8] border-[#ECCB74] text-[#4A3510]'
        )}
      >
        {sealed ? '💮 砰！！已一屁股盖上臀印生效！' : '点此召唤大屁股从天而降盖章'}
      </div>
    </button>
  );
}

/** 12. NaiwaButtPeekBackDrawer — 藏在侧边只露半个 `×` 屁股的快捷抽屉拉手 */
export function NaiwaButtPeekBackDrawer({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn('inline-flex items-center select-none overflow-hidden rounded-3xl border-2 border-[#ECCB74] bg-[#FFFDF8]', className)}>
      {open && (
        <div className="px-4 py-3 text-xs font-black text-[#4A3510] animate-molt-pop">
          🫣 被你揪着屁股从墙缝里拖出来了！
        </div>
      )}
      <button
        type="button"
        onClick={() => {
          playMoltSfx('poot');
          setOpen((o) => !o);
        }}
        className="flex items-center gap-1 p-1.5 pl-3 bg-[#FFF4CC] hover:bg-[#FFE58F] cursor-pointer"
        title="戳露在边上的 × 屁股拉开抽屉"
      >
        <span className="text-[10px] font-black text-[#5C4014]">{open ? '塞回墙缝' : '揪屁股拉开'}</span>
        <img src="/assets/ui-butt-close.png" alt="" className="w-10 h-16 object-contain" />
      </button>
    </div>
  );
}

/** 13. NaiwaConjoinedTwinDiff — 双头连体奶娃左右脑互搏代码评审器 */
export function NaiwaConjoinedTwinDiff({
  leftVerdict = '左脑：直接梭哈重构！',
  rightVerdict = '右脑：能跑就别动它！',
  className,
}: {
  leftVerdict?: string;
  rightVerdict?: string;
  className?: string;
}) {
  const [winner, setWinner] = useState<'L' | 'R'>('L');

  return (
    <div className={cn('inline-flex flex-col items-center gap-2 select-none', className)}>
      <div className="relative w-64">
        <img src="/assets/ui-mutant-twohead.png" alt="Conjoined Twin Diff" className="w-full h-auto block drop-shadow" />
        <button
          type="button"
          onClick={() => {
            playMoltSfx('pop');
            setWinner('L');
          }}
          className={cn(
            'absolute left-2 top-1/2 -translate-y-1/2 px-2 py-1 rounded-full text-[10px] font-black cursor-pointer',
            winner === 'L' ? 'bg-[#FFC629] text-[#4A3208] shadow scale-105' : 'bg-white/80 text-[#7A5B2E]'
          )}
        >
          听左头
        </button>
        <button
          type="button"
          onClick={() => {
            playMoltSfx('pop');
            setWinner('R');
          }}
          className={cn(
            'absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 rounded-full text-[10px] font-black cursor-pointer',
            winner === 'R' ? 'bg-[#7CD4A6] text-white shadow scale-105' : 'bg-white/80 text-[#7A5B2E]'
          )}
        >
          听右头
        </button>
      </div>
      <span className="text-xs font-black text-[#4A3510]">
        {winner === 'L' ? `🗣️ ${leftVerdict}` : `🗣️ ${rightVerdict}`}
      </span>
    </div>
  );
}

/** 14. NaiwaBellyButtonRadioGroup — 一排小漩涡肚脐眼戳窝单选器 */
export function NaiwaBellyButtonRadioGroup({
  options = ['软糯模式', '狂暴模式', '装死模式'],
  className,
}: {
  options?: string[];
  className?: string;
}) {
  const [sel, setSel] = useState(0);

  return (
    <div className={cn('inline-flex flex-wrap items-center gap-3 select-none', className)}>
      {options.map((opt, idx) => {
        const active = sel === idx;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => {
              playMoltSfx('duang');
              setSel(idx);
            }}
            className={cn(
              'flex flex-col items-center gap-1 p-2 rounded-2xl border-2 cursor-pointer transition-all',
              active ? 'bg-[#FFF5D2] border-[#E08900] scale-105 shadow' : 'bg-[#FFFDF8] border-[#EFE0B8] opacity-70'
            )}
          >
            <img src="/assets/ui-navel-portal.png" alt="" className="w-16 h-11 object-contain" />
            <span className="text-[11px] font-black text-[#4A3510]">{opt}</span>
          </button>
        );
      })}
    </div>
  );
}

/** 15. NaiwaMoltMetamorphosisStage — 一键敲碎紫蓝 AI 塑料壳钻出 3D 奶娃真身蜕皮台 */
export function NaiwaMoltMetamorphosisStage({ className }: { className?: string }) {
  const [molted, setMolted] = useState(true);

  return (
    <div
      onClick={() => {
        playMoltSfx(molted ? 'pop' : 'laugh');
        setMolted((m) => !m);
      }}
      className={cn('inline-flex flex-col items-center gap-2 cursor-pointer select-none', className)}
    >
      {!molted ? (
        <div className="p-5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-medium shadow-md">
          🤖 千篇一律紫蓝渐变 AI 塑料外壳（点我破壳蜕皮！）
        </div>
      ) : (
        <div className="relative flex items-center gap-3 p-3 pr-5 rounded-[30px] bg-gradient-to-r from-[#FFF6D6] to-[#FFE48F] border-2 border-[#E09600] shadow-lg animate-molt-pop">
          <img src="/assets/naiwa-chaos.png" alt="Molted Naiwa" className="w-16 h-20 object-contain animate-molt-wiggle" />
          <div>
            <div className="text-sm font-black text-[#4A3208]">🐣 咔嚓！已撕碎塑料壳钻出 3D 奶娃真身！</div>
            <div className="text-[11px] font-bold text-[#7A5B2E]">178 个跨宇宙组件已就绪（点此回放破壳）</div>
          </div>
        </div>
      )}
    </div>
  );
}
