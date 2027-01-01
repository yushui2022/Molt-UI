import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Blocks,
  BookOpen,
  Check,
  Copy,
  Github,
  Layers,
  Search,
  Sparkles,
  Terminal,
  Wand2,
} from 'lucide-react';
import {
  MOLT_SKINS,
  type MoltSkin,
  useMolt,
  MoltBadge,
  MoltButton,
  MoltCard,
  MoltCodeBlock,
  MoltCommandPalette,
  MoltEyes,
  MoltKbd,
  MoltMarquee,
  NaiwaBellyBoxFrame,
  NaiwaBellyButton,
  NaiwaBlownBubbleChat,
  NaiwaBodyButtonFrame,
  NaiwaButtCheekSegmented,
  NaiwaButtCloseButton,
  NaiwaCrossEyedSlider,
  NaiwaDonutRingProgress,
  NaiwaJawDropSelect,
  NaiwaMultiChinStepper,
  NaiwaNostrilOutletSwitch,
  NaiwaOpenBrainMemoryMeter,
  NaiwaOuroborosSpinner,
  NaiwaPancakeButton,
  NaiwaPancakeStackMenu,
  NaiwaPootCloudToast,
  NaiwaSausageFrame,
  NaiwaSplitLegsSwitch,
  NaiwaStompCheckbox,
  NaiwaStretchMouthInput,
  NaiwaTeethPianoSynth,
} from './registry/molt';
import { DocsExplorer, type DocsSectionId } from './showcase/DocsExplorer';
import { AppTemplates } from './showcase/AppTemplates';
import { cn } from './lib/utils';

type TopRoute = 'overview' | 'components' | 'blocks' | 'cli';

const ALL_FEATURED_NAMES = [
  'NaiwaNostrilOutletSwitch (3D 双鼻孔 220V 两孔插座通电开关)',
  'NaiwaTeethPianoSynth (3D 八颗大白牙八度合成器电子琴)',
  'NaiwaOpenBrainMemoryMeter (3D 掀开天灵盖脑容量监控仪)',
  'NaiwaCrossEyedSlider (3D 双绿眼球斗鸡眼对焦滑块)',
  'NaiwaSwallowedCard (3D 一口吞下 16:9 屏幕撑扁躯干大卡片)',
  'NaiwaBellyPouchDropzone (3D 袋鼠大肚皮肉兜文件收纳袋)',
  'NaiwaTugOfWarSplitSlider (3D 双奶娃死命拔河分账比例滑块)',
  'NaiwaDonutRingProgress (3D 弯腰咬脚 O 型肉身甜甜圈环形图)',
  'NaiwaButtCheekSegmented (3D 双蜜桃臀瓣拍左/拍右切换器)',
  'NaiwaBlownBubbleChat (3D 嘴巴吹大奶白泡泡聊天气泡)',
  'NaiwaPootCloudToast (3D 撅屁股噗出奶油通知云)',
  'NaiwaButtCloseButton (3D 回头看 × 屁股关闭按钮)',
  'NaiwaJawDropSelect (3D 下巴脱臼深渊巨口下拉框)',
  'NaiwaStretchMouthInput (3D 双手硬扯嘴角中空输入框)',
  'NaiwaPancakeButton (3D 趴地 ↔ 压扁双帧肉饼按钮)',
  'NaiwaOuroborosSpinner (3D 自己咬 × 屁股莫比乌斯加载环)',
  'NaiwaStompCheckbox (3D 挖煤大脚踩扁豆腐块奶娃复选框)',
  'NaiwaMultiChinStepper (3D 无限叠肥肉双下巴数字步进器)',
  'NaiwaOwlKnob (3D 猫头鹰 360° 拧断脖子圆旋钮)',
  'NaiwaHeadStuckToast (3D 倒栽葱插框乱蹬腿通知条)',
  'NaiwaTongueScroll (3D 吐出一米长红舌头圣旨展开框)',
  'NaiwaButtSmashDelete (3D 泰山压顶一屁股坐碎删除器)',
  'NaiwaCentipedeProgress (3D 多足毛毛虫越长越多腿进度条)',
  'NaiwaBellyRollsAccordion (3D 扒开米其林三层肥肚腩手风琴)',
  'NaiwaFootKickPagination (3D 左右挖煤大脚踢圆头分页器)',
  'NaiwaAwoogaButton (3D 眼珠弹出三寸放大预览按钮)',
  'NaiwaNavelPopover (3D 扒开漩涡肚脐眼异次元气泡窗)',
  'NaiwaLongNeckSlider (3D 真实皮肤褶皱拉长脖子滑块)',
  'NaiwaSplitLegsSwitch (3D 背对亮屁股 ↔ 180° 一字马劈叉开关)',
  'NaiwaLongArmDropdown (3D 两米细长手臂悬吊菜单)',
  'NaiwaMutantCapsules (3D 双头连体 · 三眼畸变 · 逃跑胶囊)',
  'NaiwaBellyButton (奶白大肚皮夹心 + 挖煤爪搭扣按钮)',
  'NaiwaDynamicCapsule (奶娃灵动岛伸缩胶囊)',
  'MoltButton / MoltCard / MoltModal / MoltDrawer / MoltCommandPalette',
  'MoltTable / MoltStatCard / MoltChatBubble / MoltAudioPlayer',
];

export default function App() {
  const { skin, setSkin } = useMolt();
  const [route, setRoute] = useState<TopRoute>('overview');
  const [docsInitialSec, setDocsInitialSec] = useState<DocsSectionId>('head-anatomy');
  const [cmdOpen, setCmdOpen] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [chaosHero, setChaosHero] = useState(false);

  // Featured Bento Grid interactive states
  const [bentoDismissed, setBentoDismissed] = useState(false);
  const [bentoJaw, setBentoJaw] = useState('1');
  const [bentoMouth, setBentoMouth] = useState('');
  const [bentoChins, setBentoChins] = useState(3);
  const [bentoStomp, setBentoStomp] = useState(true);
  const [bentoSplit, setBentoSplit] = useState(true);

  const isNaiwa = skin === 'naiwa';
  const isY2K = skin === 'y2k';
  const isSlop = skin === 'slop';

  const installCmd = 'npx skills add yushui2022/Molt-UI';

  const cycleSkin = () => {
    if (skin === 'slop') setSkin('naiwa');
    else if (skin === 'naiwa') setSkin('y2k');
    else setSkin('naiwa');
  };

  const jumpToDocs = (sec: DocsSectionId) => {
    setDocsInitialSec(sec);
    setRoute('components');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const commandItems = useMemo(
    () => [
      {
        id: 'nav-overview',
        group: '站点导航 (Pages)',
        label: '🏠 Overview · 首页 Bento 陈列馆',
        hint: 'Page',
        onSelect: () => setRoute('overview'),
      },
      {
        id: 'nav-components',
        group: '站点导航 (Pages)',
        label: '🧩 Components · 178 组件独立展台文档库 (含 114 款肉身解剖控件)',
        hint: 'Docs',
        onSelect: () => setRoute('components'),
      },
      {
        id: 'nav-blocks',
        group: '站点导航 (Pages)',
        label: '🖥️ Blocks · 6 套仿真浏览器整站样板间',
        hint: 'Blocks',
        onSelect: () => setRoute('blocks'),
      },
      {
        id: 'skin-naiwa',
        group: '多宇宙换肤 (Themes)',
        label: '🍼 切换到：奶娃 3D 软胶宇宙',
        hint: 'Skin',
        onSelect: () => setSkin('naiwa'),
      },
      {
        id: 'skin-y2k',
        group: '多宇宙换肤 (Themes)',
        label: '💿 切换到：千禧年 Y2K 液态铬金属宇宙',
        hint: 'Skin',
        onSelect: () => setSkin('y2k'),
      },
      {
        id: 'skin-slop',
        group: '多宇宙换肤 (Themes)',
        label: '🤖 切换到：蜕皮前 AI Slop 紫蓝塑料对照组',
        hint: 'Control',
        onSelect: () => setSkin('slop'),
      },
      ...ALL_FEATURED_NAMES.map((name, idx) => ({
        id: `c-${idx}`,
        group: '核心组件直达 (Components)',
        label: name,
        hint: 'Open',
        onSelect: () => jumpToDocs('all'),
      })),
    ],
    [setSkin]
  );

  return (
    <div
      className={cn(
        'min-h-screen transition-colors duration-300',
        isNaiwa && 'naiwa-ambient text-[#4A3510]',
        isY2K && 'y2k-scanlines text-[#E2F1FF]',
        isSlop && 'bg-slate-50 text-slate-900'
      )}
    >
      <MoltCommandPalette open={cmdOpen} onOpenChange={setCmdOpen} items={commandItems} />

      {/* =====================================================================
       * 1. FLAGSHIP TOP DOCUMENTATION NAVBAR (shadcn/ui × Magic UI style)
       * =================================================================== */}
      <header
        className={cn(
          'sticky top-0 z-40 backdrop-blur-md transition-all',
          isNaiwa && 'bg-[#FFFDF8]/88 border-b border-[#EFE0B8]',
          isY2K && 'bg-[#060A1D]/90 border-b border-[#00F0FF]/50 shadow-[0_0_24px_rgba(0,240,255,0.18)]',
          isSlop && 'bg-white/90 border-b border-slate-200'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Left: Brand + Primary Route Links */}
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={() => setRoute('overview')}
              className="flex items-center gap-2 cursor-pointer focus:outline-none shrink-0 whitespace-nowrap"
            >
              <MoltEyes size="sm" mood={chaosHero ? 'chaos' : 'stare'} />
              <span
                style={{
                  fontFamily: isY2K
                    ? "'Orbitron', sans-serif"
                    : isNaiwa
                    ? "'Fredoka', 'PingFang SC', sans-serif"
                    : undefined,
                }}
                className={cn(
                  'text-lg font-black tracking-tight whitespace-nowrap',
                  isY2K && 'bg-gradient-to-r from-[#00F0FF] via-white to-[#FF2A85] bg-clip-text text-transparent'
                )}
              >
                Molt-UI
              </span>
              <span
                className={cn(
                  'px-2 py-0.5 text-[10px] font-black font-mono whitespace-nowrap shrink-0',
                  isNaiwa && 'rounded-full bg-[#FFF0B8] text-[#6E4B0E] border border-[#ECCB72]',
                  isY2K && 'rounded-[2px] bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/40',
                  isSlop && 'rounded-full bg-slate-100 text-slate-600'
                )}
              >
                v0.3
              </span>
            </button>

            <nav className="hidden md:flex items-center gap-1 shrink-0">
              {(
                [
                  { id: 'overview', label: 'Overview' },
                  { id: 'components', label: 'Components (178)' },
                  { id: 'blocks', label: 'Blocks (6)' },
                  { id: 'cli', label: 'Skills & CLI' },
                ] as { id: TopRoute; label: string }[]
              ).map((item) => {
                const active = route === item.id;
                if (isNaiwa && active) {
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setRoute(item.id)}
                      className="bg-transparent border-0 p-0 cursor-pointer shrink-0 focus:outline-none"
                    >
                      <NaiwaBodyButtonFrame variant="primary" size="xs">
                        {item.label}
                      </NaiwaBodyButtonFrame>
                    </button>
                  );
                }
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRoute(item.id)}
                    className={cn(
                      'px-2.5 py-1.5 text-xs font-bold cursor-pointer transition-all whitespace-nowrap shrink-0',
                      isNaiwa && 'rounded-lg text-[#6E5023] hover:text-[#2E1F10] hover:bg-[#E8D8B8]/60 font-black',
                      isY2K &&
                        (active
                          ? 'rounded-[2px] bg-[#00F0FF]/20 text-[#00F0FF] font-mono border border-[#00F0FF]/50'
                          : 'text-slate-400 hover:text-white font-mono'),
                      isSlop &&
                        (active
                          ? 'rounded-md bg-slate-100 text-slate-900 font-semibold'
                          : 'text-slate-500 hover:text-slate-900 font-medium')
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right: Search ⌘K + Universe Switcher + GitHub */}
          <div className="flex items-center gap-2 shrink-0">
            {isNaiwa ? (
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                className="hidden xl:inline-flex bg-transparent border-0 p-0 cursor-pointer focus:outline-none hover:scale-[1.02] transition-transform"
              >
                <NaiwaBodyButtonFrame variant="secondary" size="xs">
                  <Search className="w-3 h-3 shrink-0" />
                  <span>搜组件</span>
                  <span className="px-1 py-0.2 rounded bg-[#4E3922] text-[#FAF2DF] text-[9px] font-mono">
                    ⌘K
                  </span>
                </NaiwaBodyButtonFrame>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                className={cn(
                  'hidden lg:inline-flex items-center justify-between gap-4 w-52 px-3 py-1.5 text-xs cursor-pointer transition-all',
                  isY2K && 'rounded-[2px] bg-[#0A1028] border border-[#24366E] text-slate-400 font-mono hover:border-[#00F0FF]',
                  isSlop && 'rounded-lg bg-slate-100 border border-slate-200 text-slate-500'
                )}
              >
                <span className="inline-flex items-center gap-1.5 truncate">
                  <Search className="w-3.5 h-3.5 shrink-0" />
                  <span>Search docs...</span>
                </span>
                <MoltKbd>⌘K</MoltKbd>
              </button>
            )}

            {/* Compact 3-Universe Switcher */}
            <div
              className={cn(
                'inline-flex items-center p-0.5',
                isNaiwa && 'rounded-xl bg-[#EADBC0] border-2 border-[#C9A86A]',
                isY2K && 'rounded-[2px] bg-[#0B122C] border border-[#263973]',
                isSlop && 'rounded-lg bg-slate-100 border border-slate-200'
              )}
            >
              {(['naiwa', 'y2k', 'slop'] as MoltSkin[]).map((s) => {
                const active = skin === s;
                const text = s === 'naiwa' ? '🍼 奶娃3D' : s === 'y2k' ? '💿 Y2K' : '🤖 Slop';
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSkin(s)}
                    className={cn(
                      'px-2.5 py-1 text-[11px] font-black cursor-pointer transition-all whitespace-nowrap',
                      isNaiwa &&
                        (active
                          ? 'rounded-lg bg-[#4E3922] text-[#FAF2DF] shadow-sm'
                          : 'rounded-lg text-[#6E5023] hover:text-[#2E1F10]'),
                      isY2K &&
                        (active
                          ? 'rounded-[2px] bg-gradient-to-r from-[#00F0FF] to-[#FF2A85] text-black font-mono'
                          : 'text-slate-400 hover:text-white font-mono'),
                      isSlop &&
                        (active
                          ? 'rounded-md bg-white text-indigo-600 shadow-sm'
                          : 'text-slate-500 hover:text-slate-900')
                    )}
                  >
                    {text}
                  </button>
                );
              })}
            </div>

            {isNaiwa ? (
              <a
                href="https://github.com/yushui2022/Molt-UI"
                target="_blank"
                rel="noreferrer"
                className="inline-flex hover:scale-105 transition-transform"
              >
                <NaiwaBodyButtonFrame variant="secondary" size="xs">
                  <Github className="w-3 h-3" />
                  <span className="hidden sm:inline">Star</span>
                </NaiwaBodyButtonFrame>
              </a>
            ) : (
              <a
                href="https://github.com/yushui2022/Molt-UI"
                target="_blank"
                rel="noreferrer"
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold transition-all',
                  isY2K && 'rounded-[2px] bg-[#00F0FF] text-black font-mono shadow-[0_0_12px_rgba(0,240,255,0.5)]',
                  isSlop && 'rounded-lg bg-slate-900 text-white'
                )}
              >
                <Github className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Star</span>
              </a>
            )}
          </div>
        </div>

        {/* Mobile Secondary Route Bar */}
        <div className="md:hidden flex items-center gap-1 px-4 pb-2 overflow-x-auto">
          {(
            [
              { id: 'overview', label: 'Overview' },
              { id: 'components', label: 'Components (178)' },
              { id: 'blocks', label: 'Blocks (6)' },
              { id: 'cli', label: 'Skills & CLI' },
            ] as { id: TopRoute; label: string }[]
          ).map((it) => (
            <button
              key={it.id}
              type="button"
              onClick={() => setRoute(it.id)}
              className={cn(
                'px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer',
                route === it.id ? 'bg-[#FFC629] text-[#4A3208]' : 'opacity-65'
              )}
            >
              {it.label}
            </button>
          ))}
        </div>
      </header>

      {/* SLOP CONTROL MODE BANNER */}
      {isSlop && (
        <div className="bg-amber-500 text-slate-950 px-4 py-2 text-center text-xs font-bold flex flex-wrap items-center justify-center gap-3">
          <span>⚠️ 对照组模式：当前为大模型默认生成的紫蓝塑料风基线，点击立刻蜕皮对比：</span>
          <button
            type="button"
            onClick={() => setSkin('naiwa')}
            className="px-3 py-0.5 rounded-full bg-slate-950 text-amber-300 cursor-pointer"
          >
            🍼 切回奶娃 3D 软胶风
          </button>
          <button
            type="button"
            onClick={() => setSkin('y2k')}
            className="px-3 py-0.5 rounded-full bg-cyan-950 text-cyan-300 cursor-pointer"
          >
            💿 切到千禧年 Y2K
          </button>
        </div>
      )}

      {/* =====================================================================
       * ROUTE 1: OVERVIEW (Editorial Hero + 6-Cell Bento Wall + Embedded Docs)
       * =================================================================== */}
      {route === 'overview' && (
        <>
          {/* EDITORIAL FLAGSHIP HERO */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                {isNaiwa ? (
                  <button
                    type="button"
                    onClick={() => jumpToDocs('head-anatomy')}
                    className="bg-transparent border-0 p-0 cursor-pointer text-left hover:-translate-y-0.5 transition-transform focus:outline-none max-w-full"
                  >
                    <NaiwaBodyButtonFrame variant="secondary" size="sm">
                      <Sparkles className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
                      <span className="truncate">v1.0 · 全套 178 组件已升级纯 3D 奶娃肉身构建（零果冻胶囊）</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-70 shrink-0" />
                    </NaiwaBodyButtonFrame>
                  </button>
                ) : (
                  <div
                    onClick={() => jumpToDocs('buttons')}
                    className={cn(
                      'inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-bold cursor-pointer transition-all',
                      isY2K && 'rounded-[2px] bg-[#0B1433] border border-[#00F0FF]/60 text-[#00F0FF] font-mono',
                      isSlop && 'rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100'
                    )}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>New in v1.0 · 178 Multi-Universe Components &amp; Agent Skills</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                  </div>
                )}

                <h1
                  style={{
                    fontFamily: isY2K
                      ? "'Orbitron', sans-serif"
                      : isNaiwa
                      ? "'Fredoka', 'PingFang SC', system-ui, sans-serif"
                      : undefined,
                  }}
                  className={cn(
                    'text-4xl sm:text-5xl lg:text-[56px] font-black leading-[1.1] tracking-tight',
                    isNaiwa && 'text-[#4A3510]',
                    isY2K &&
                      'bg-gradient-to-b from-white via-[#B8F5FF] to-[#7B8CDE] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(0,240,255,0.35)]',
                    isSlop && 'text-slate-900'
                  )}
                >
                  {isNaiwa && (
                    <>
                      拒绝千篇一律 AI 塑料风，
                      <br />
                      给前端换一身{' '}
                      <span className="bg-gradient-to-r from-[#F59E0B] to-[#D97706] bg-clip-text text-transparent">
                        有灵魂的皮囊
                      </span>
                    </>
                  )}
                  {isY2K && 'SHED THE AI SLOP. ENTER YEAR 2000.'}
                  {isSlop && 'The Generic AI SaaS Baseline Before Molting.'}
                </h1>

                <p
                  className={cn(
                    'text-base sm:text-lg leading-relaxed max-w-2xl',
                    isNaiwa && 'text-[#7A5B2E] font-medium',
                    isY2K && 'text-[#94A3B8] font-mono text-sm sm:text-base',
                    isSlop && 'text-slate-600'
                  )}
                >
                  {MOLT_SKINS[skin].taglineZh}{' '}
                  提供 <strong>178 个开箱即用 React + Tailwind 组件（含 114 款直接长在奶娃五官与肉身上的 3D 解剖控件）</strong>、<strong>6 套整站样板间</strong>与{' '}
                  <strong>Claude Code / Codex 专用 SKILL.md</strong>。
                </p>

                {/* Primary CTA Row + Terminal Copy Pill */}
                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  {isNaiwa ? (
                    <NaiwaBellyButton size="lg" tone="gold" onClick={() => setRoute('components')}>
                      <BookOpen className="w-4 h-4" />
                      <span>浏览 178 组件文档</span>
                    </NaiwaBellyButton>
                  ) : (
                    <MoltButton size="lg" variant="primary" withEyes onClick={() => setRoute('components')}>
                      <BookOpen className="w-4 h-4" />
                      <span>Browse 178 Components</span>
                    </MoltButton>
                  )}

                  <MoltButton size="lg" variant="secondary" onClick={() => setRoute('blocks')}>
                    <Blocks className="w-4 h-4" />
                    <span>查看整站样板间 (6)</span>
                  </MoltButton>

                  <MoltButton size="lg" variant="accent" onClick={cycleSkin}>
                    <Wand2 className="w-4 h-4" />
                    <span>一键蜕皮换宇宙</span>
                  </MoltButton>
                </div>

                {/* 3D Sausage CLI Body Bar + Metric Counters */}
                <div className="pt-2 space-y-4">
                  {isNaiwa ? (
                    <div className="w-full max-w-2xl">
                      <NaiwaSausageFrame
                        size="md"
                        buttTitle="戳 × 屁股复制安装命令"
                        onButtClick={() => {
                          navigator.clipboard.writeText(installCmd);
                          setCopiedCmd(true);
                          setTimeout(() => setCopiedCmd(false), 1600);
                        }}
                      >
                        <div className="w-full flex items-center justify-between gap-2 min-w-0">
                          <span className="inline-flex items-center gap-2 min-w-0">
                            <Terminal className="w-4 h-4 shrink-0 text-[#6E5023]" />
                            <code className="text-xs sm:text-sm font-mono font-black text-[#3D290C] truncate">
                              {installCmd}
                            </code>
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(installCmd);
                              setCopiedCmd(true);
                              setTimeout(() => setCopiedCmd(false), 1600);
                            }}
                            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#4E3922] text-[#FAF2DF] text-[11px] font-black cursor-pointer hover:bg-[#332414]"
                          >
                            {copiedCmd ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                            <span>{copiedCmd ? '已吞入' : 'Copy'}</span>
                          </button>
                        </div>
                      </NaiwaSausageFrame>
                    </div>
                  ) : (
                    <div
                      className={cn(
                        'inline-flex items-center gap-3 px-4 py-2.5 max-w-full',
                        isY2K && 'rounded-[2px] bg-[#080E24] border border-[#00F0FF]/60',
                        isSlop && 'rounded-xl bg-white border border-slate-200'
                      )}
                    >
                      <Terminal className="w-4 h-4 shrink-0 text-[#00F0FF]" />
                      <code className={cn('text-xs sm:text-sm font-mono font-bold truncate', isY2K && 'text-[#CCFF00]')}>
                        {installCmd}
                      </code>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(installCmd);
                          setCopiedCmd(true);
                          setTimeout(() => setCopiedCmd(false), 1600);
                        }}
                        className={cn(
                          'shrink-0 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold cursor-pointer',
                          isY2K && 'rounded-[2px] bg-[#00F0FF] text-black font-mono',
                          isSlop && 'rounded bg-slate-100 text-slate-700'
                        )}
                      >
                        {copiedCmd ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedCmd ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl pt-1">
                    {[
                      { k: '178 个', v: '100% 肉身构建组件' },
                      { k: '75 张', v: '原创 3D 奶娃切片' },
                      { k: '6 套', v: '整站实战 Blocks' },
                      { k: '3 份', v: '内置 Agent Skills' },
                    ].map((m) => (
                      <div key={m.v}>
                        <div className="text-xl font-black">{m.k}</div>
                        <div className="text-xs opacity-65 font-semibold">{m.v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hero Right 100% 3D Swallowed-Torso Sculptural Stage */}
              <div className="lg:col-span-5 flex justify-center">
                {isNaiwa && (
                  <NaiwaBellyBoxFrame
                    showHead
                    showFeet
                    className="w-full max-w-md"
                    bellyClassName="p-3 sm:p-4 flex flex-col items-center"
                  >
                    <div className="w-full flex items-center justify-between gap-2 mb-1">
                      <MoltBadge tone="mint">● 3D Clay Body Engine</MoltBadge>
                      <span className="text-[10px] font-mono font-bold text-[#7A5C32]">CLICK TO POKE</span>
                    </div>
                    <div
                      className="relative w-52 h-52 cursor-pointer select-none group"
                      onClick={() => setChaosHero((c) => !c)}
                    >
                      <img
                        src="/assets/naiwa-stare.png"
                        alt="Molt-UI 3D Mascot Idle"
                        className={cn(
                          'absolute inset-0 w-full h-full object-contain transition-all duration-200 group-hover:scale-105 drop-shadow-[0_16px_24px_rgba(120,78,16,0.28)]',
                          chaosHero ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100 animate-molt-float'
                        )}
                      />
                      <img
                        src="/assets/naiwa-chaos.png"
                        alt="Molt-UI 3D Mascot Pupil Earthquake"
                        className={cn(
                          'absolute inset-0 w-full h-full object-contain transition-all duration-200 group-hover:scale-105 drop-shadow-[0_16px_24px_rgba(120,78,16,0.28)]',
                          chaosHero ? 'opacity-100 scale-100 animate-molt-wiggle' : 'opacity-0 scale-90 pointer-events-none'
                        )}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setChaosHero((c) => !c)}
                      className="mt-2 bg-transparent border-0 p-0 cursor-pointer hover:scale-[1.02] active:scale-95 transition-transform focus:outline-none"
                    >
                      <NaiwaBodyButtonFrame variant={chaosHero ? 'danger' : 'secondary'} size="sm">
                        {chaosHero
                          ? '◉_o 瞳孔地震已触发（点我恢复呆立）'
                          : '双手捧肚面无表情看你（点我瞳孔地震）'}
                      </NaiwaBodyButtonFrame>
                    </button>
                  </NaiwaBellyBoxFrame>
                )}

                {isY2K && (
                  <MoltCard
                    title="MOLT_CYBER_2000.EXE"
                    subtitle="FRUTIGER AQUA + LIQUID CHROME"
                    className="w-full max-w-md"
                  >
                    <div className="flex items-center justify-around py-6">
                      <img src="/assets/y2k-star.png" alt="Y2K Star" className="w-36 h-36 object-contain animate-molt-float" />
                      <img src="/assets/y2k-orb.png" alt="Y2K Orb" className="w-32 h-32 object-contain animate-molt-float" />
                    </div>
                  </MoltCard>
                )}

                {isSlop && (
                  <MoltCard title="Standard SaaS Card" subtitle="Generic LLM Output" className="w-full max-w-md">
                    <div className="h-44 rounded-xl bg-gradient-to-br from-indigo-500/15 to-purple-500/15 border border-indigo-100 flex items-center justify-center text-xs text-indigo-600 font-medium">
                      Click &quot;🍼 奶娃3D&quot; or &quot;💿 Y2K&quot; to molt this card!
                    </div>
                  </MoltCard>
                )}
              </div>
            </div>
          </section>

          {/* =================================================================
           * 2. FLAGSHIP ASYMMETRIC BENTO SHOWCASE WALL (Like Magic UI / Linear)
           * =============================================================== */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest opacity-60">
                  FEATURED INTERACTIVE BENTO
                </span>
                <h2
                  style={{
                    fontFamily: isY2K
                      ? "'Orbitron', sans-serif"
                      : isNaiwa
                      ? "'Fredoka', 'PingFang SC', sans-serif"
                      : undefined,
                  }}
                  className="text-2xl sm:text-3xl font-black mt-1"
                >
                  明星组件交互陈列馆（全部可直接点击把玩）
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setRoute('components')}
                className="text-xs font-bold inline-flex items-center gap-1 hover:underline cursor-pointer"
              >
                <span>进入完整 178 组件文档库</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Clean 12-Column Architectural Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5">
              {/* BENTO 01 (4 cols): Look-Back `×` Butt Close + Hydraulic Pancake Button */}
              <div
                className={cn(
                  'relative overflow-visible hover:z-20 focus-within:z-30 md:col-span-3 lg:col-span-4 p-6 flex flex-col justify-between min-h-[270px]',
                  isNaiwa && 'rounded-[24px] bg-[#FAF2DF] border-[5px] border-[#DF9E1E] shadow-[inset_0_3px_8px_rgba(125,82,14,0.18),0_12px_26px_-8px_rgba(115,76,18,0.24)]',
                  isY2K && 'rounded-[3px] bg-[#080D21] border border-[#1E2F66]',
                  isSlop && 'rounded-2xl bg-white border border-slate-200'
                )}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase opacity-55">01 // CLOSE &amp; SPLAT</span>
                    <h3 className="text-sm font-black mt-0.5">回头看「×」屁股关闭键 &amp; 踩扁肉饼键</h3>
                  </div>
                </div>

                <div className="my-auto py-4 flex flex-col items-center justify-center gap-3">
                  {bentoDismissed ? (
                    <MoltButton size="sm" variant="primary" onClick={() => setBentoDismissed(false)}>
                      噗！已被戳屁股关掉 · 点此恢复
                    </MoltButton>
                  ) : (
                    <div className="relative w-full p-4 rounded-2xl bg-[#FFF8E3]/80 border border-[#EED28C] text-xs font-bold text-[#5C4014]">
                      <div className="absolute -top-9 -right-2">
                        <NaiwaButtCloseButton size="sm" onClose={() => setBentoDismissed(true)} />
                      </div>
                      <span>点右上角屁股上的 × 关掉这张小卡</span>
                    </div>
                  )}
                  <NaiwaPancakeButton className="w-56">踩扁肉饼按钮</NaiwaPancakeButton>
                </div>
              </div>

              {/* BENTO 02 (4 cols): Dislocating Jaw-Drop Dropdown */}
              <div
                className={cn(
                  'relative overflow-visible hover:z-20 focus-within:z-30 md:col-span-3 lg:col-span-4 p-6 flex flex-col justify-between min-h-[270px]',
                  isNaiwa && 'rounded-[24px] bg-[#FAF2DF] border-[5px] border-[#DF9E1E] shadow-[inset_0_3px_8px_rgba(125,82,14,0.18),0_12px_26px_-8px_rgba(115,76,18,0.24)]',
                  isY2K && 'rounded-[3px] bg-[#080D21] border border-[#1E2F66]',
                  isSlop && 'rounded-2xl bg-white border border-slate-200'
                )}
              >
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase opacity-55">02 // JAW-DROP SELECT</span>
                  <h3 className="text-sm font-black mt-0.5">下巴脱臼上下颚咬合下拉框</h3>
                </div>
                <div className="my-auto py-3 flex items-center justify-center">
                  <NaiwaJawDropSelect
                    value={bentoJaw}
                    onChange={setBentoJaw}
                    options={[
                      { value: '1', label: '点我掰开大嘴（下巴掉到底）', sub: '带 3D 挖煤双手托脱臼下巴' },
                      { value: '2', label: '星野 AI 翻车原味基因', sub: '从嗓子眼里吐出的选项' },
                      { value: '3', label: '死鱼眼瞳孔地震脑电波' },
                    ]}
                  />
                </div>
              </div>

              {/* BENTO 03 (4 cols): Multi-Chin Stepper */}
              <div
                className={cn(
                  'relative overflow-visible hover:z-20 focus-within:z-30 md:col-span-6 lg:col-span-4 p-6 flex flex-col justify-between min-h-[270px]',
                  isNaiwa && 'rounded-[24px] bg-[#FAF2DF] border-[5px] border-[#DF9E1E] shadow-[inset_0_3px_8px_rgba(125,82,14,0.18),0_12px_26px_-8px_rgba(115,76,18,0.24)]',
                  isY2K && 'rounded-[3px] bg-[#080D21] border border-[#1E2F66]',
                  isSlop && 'rounded-2xl bg-white border border-slate-200'
                )}
              >
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase opacity-55">03 // MULTI-CHIN STEPPER</span>
                  <h3 className="text-sm font-black mt-0.5">点 +1 真长出一层 3D 肥肉双下巴</h3>
                </div>
                <div className="my-auto pt-2 flex justify-center">
                  <NaiwaMultiChinStepper value={bentoChins} onChange={setBentoChins} className="w-full shadow-none border-0 p-0 bg-transparent" />
                </div>
              </div>

              {/* BENTO 04 (7 cols): Hands-Pulling-Mouth Input */}
              <div
                className={cn(
                  'relative overflow-visible hover:z-20 focus-within:z-30 md:col-span-6 lg:col-span-7 p-6 flex flex-col justify-between',
                  isNaiwa && 'rounded-[24px] bg-[#FAF2DF] border-[5px] border-[#DF9E1E] shadow-[inset_0_3px_8px_rgba(125,82,14,0.18),0_12px_26px_-8px_rgba(115,76,18,0.24)]',
                  isY2K && 'rounded-[3px] bg-[#080D21] border border-[#1E2F66]',
                  isSlop && 'rounded-2xl bg-white border border-slate-200'
                )}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase opacity-55">04 // STRETCH-MOUTH INPUT</span>
                    <h3 className="text-sm font-black mt-0.5">双手硬扯嘴角中空输入框（直接在它被扯开的嘴里打字）</h3>
                  </div>
                </div>
                <div className="my-auto py-3 flex justify-center">
                  <NaiwaStretchMouthInput
                    value={bentoMouth}
                    onChange={setBentoMouth}
                    placeholder="点击大嘴直接输入文字..."
                  />
                </div>
              </div>

              {/* BENTO 05 (5 cols): Ouroboros Spinner + Stomp Checkbox + 180 Split Switch */}
              <div
                className={cn(
                  'relative overflow-visible hover:z-20 focus-within:z-30 md:col-span-6 lg:col-span-5 p-6 flex flex-col justify-between gap-4',
                  isNaiwa && 'rounded-[24px] bg-[#FAF2DF] border-[5px] border-[#DF9E1E] shadow-[inset_0_3px_8px_rgba(125,82,14,0.18),0_12px_26px_-8px_rgba(115,76,18,0.24)]',
                  isY2K && 'rounded-[3px] bg-[#080D21] border border-[#1E2F66]',
                  isSlop && 'rounded-2xl bg-white border border-slate-200'
                )}
              >
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase opacity-55">05 // OUROBOROS · STOMP · 180° SPLIT</span>
                  <h3 className="text-sm font-black mt-0.5">咬屁股加载环 · 大脚踩扁复选框 · 一字马开关</h3>
                </div>
                <div className="flex items-center justify-around gap-3">
                  <NaiwaOuroborosSpinner size="sm" label="" />
                  <NaiwaStompCheckbox
                    checked={bentoStomp}
                    onCheckedChange={setBentoStomp}
                    label="一脚踩扁打勾"
                  />
                </div>
                <div className="flex justify-center">
                  <NaiwaSplitLegsSwitch checked={bentoSplit} onCheckedChange={setBentoSplit} />
                </div>
              </div>

              {/* BENTO 06 (4 cols): Nostril 2-Prong Power Outlet + Open Skull Brain Meter */}
              <div
                className={cn(
                  'relative overflow-visible hover:z-20 focus-within:z-30 md:col-span-6 lg:col-span-4 p-6 flex flex-col justify-between gap-3',
                  isNaiwa && 'rounded-[24px] bg-[#FAF2DF] border-[5px] border-[#DF9E1E] shadow-[inset_0_3px_8px_rgba(125,82,14,0.18),0_12px_26px_-8px_rgba(115,76,18,0.24)]',
                  isY2K && 'rounded-[3px] bg-[#080D21] border border-[#1E2F66]',
                  isSlop && 'rounded-2xl bg-white border border-slate-200'
                )}
              >
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase opacity-55">06 // NOSTRIL SOCKET &amp; OPEN CRANIUM</span>
                  <h3 className="text-sm font-black mt-0.5">双鼻孔两孔插座 &amp; 掀天灵盖脑浆计</h3>
                </div>
                <div className="flex items-center justify-around gap-2">
                  <NaiwaNostrilOutletSwitch label="鼻孔插座" />
                  <NaiwaOpenBrainMemoryMeter label="脑浆" />
                </div>
              </div>

              {/* BENTO 07 (4 cols): Playable 8-Teeth Piano + Twin Butt-Cheek Segmented Toggle */}
              <div
                className={cn(
                  'relative overflow-visible hover:z-20 focus-within:z-30 md:col-span-6 lg:col-span-4 p-6 flex flex-col justify-between gap-3',
                  isNaiwa && 'rounded-[24px] bg-[#FAF2DF] border-[5px] border-[#DF9E1E] shadow-[inset_0_3px_8px_rgba(125,82,14,0.18),0_12px_26px_-8px_rgba(115,76,18,0.24)]',
                  isY2K && 'rounded-[3px] bg-[#080D21] border border-[#1E2F66]',
                  isSlop && 'rounded-2xl bg-white border border-slate-200'
                )}
              >
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase opacity-55">07 // 8-TEETH SYNTH &amp; TWIN CHEEKS</span>
                  <h3 className="text-sm font-black mt-0.5">弹八颗大白牙电子琴 &amp; 拍左右屁股瓣切换</h3>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <NaiwaTeethPianoSynth />
                  <NaiwaButtCheekSegmented />
                </div>
              </div>

              {/* BENTO 08 (4 cols): Cross-Eyed Slider + O-Ring Body Donut + Mouth-Blown Chat + Butt Poot Cloud */}
              <div
                className={cn(
                  'relative overflow-visible hover:z-20 focus-within:z-30 md:col-span-6 lg:col-span-4 p-6 flex flex-col justify-between gap-3',
                  isNaiwa && 'rounded-[24px] bg-[#FAF2DF] border-[5px] border-[#DF9E1E] shadow-[inset_0_3px_8px_rgba(125,82,14,0.18),0_12px_26px_-8px_rgba(115,76,18,0.24)]',
                  isY2K && 'rounded-[3px] bg-[#080D21] border border-[#1E2F66]',
                  isSlop && 'rounded-2xl bg-white border border-slate-200'
                )}
              >
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase opacity-55">08 // EYEBALLS · O-BODY · POOT CLOUD</span>
                  <h3 className="text-sm font-black mt-0.5">斗鸡眼滑块 · 弯腰圆环图 · 吹泡聊天 · 噗云通知</h3>
                </div>
                <div className="flex items-center justify-around gap-2">
                  <NaiwaCrossEyedSlider />
                  <NaiwaDonutRingProgress />
                </div>
                <NaiwaBlownBubbleChat message="所有气泡和圆环都是我自己的肉身！" />
              </div>
            </div>
          </section>

          <MoltMarquee
            items={
              isY2K
                ? ['178 MULTI-SKIN COMPONENTS', '114 BODY-BUILT 3D NAIWA CONTROLS', 'FRUTIGER AQUA + LIQUID CHROME', 'CLAUDE CODE & CODEX SKILL READY']
                : [
                    '178 个跨宇宙与肉身解剖组件 · 114 款直接生长在 3D 奶娃身体器官上',
                    '左侧固定分类树支持按 16 大类别精准检索',
                    '每个展台右上角一键切换 Preview 与 JSX 源码',
                    '支持 Claude Code / Codex / Cursor / Antigravity',
                  ]
            }
          />

          {/* EMBEDDED FULL LEFT-SIDEBAR DOCS EXPLORER BELOW BENTO */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
            <DocsExplorer
              initialSection={docsInitialSec}
              onOpenCommandPalette={() => setCmdOpen(true)}
            />
          </section>
        </>
      )}

      {/* =====================================================================
       * ROUTE 2: DEDICATED FULL-BLEED COMPONENTS DOCS VIEW
       * =================================================================== */}
      {route === 'components' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <DocsExplorer
            key={docsInitialSec}
            initialSection={docsInitialSec}
            onOpenCommandPalette={() => setCmdOpen(true)}
          />
        </main>
      )}

      {/* =====================================================================
       * ROUTE 3: DEDICATED BROWSER-FRAMED BLOCKS / TEMPLATES VIEW
       * =================================================================== */}
      {route === 'blocks' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
          <div className="max-w-2xl">
            <MoltBadge tone="mint">PRODUCTION &amp; SURREAL BLOCKS</MoltBadge>
            <h1 className="text-3xl sm:text-4xl font-black mt-2">整站实战样板间 (Blocks)</h1>
            <p className="text-sm opacity-75 mt-1.5">
              包含由全套 3D 畸变控件拼装的「奶娃人体工学设置面板」、「AI Coding Agent 工作台」、「算力监控看板」与「合成器电台」。
            </p>
          </div>
          <AppTemplates />
        </main>
      )}

      {/* =====================================================================
       * ROUTE 4: AGENT SKILLS & CLI INSTALLATION DOCS
       * =================================================================== */}
      {route === 'cli' && (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
          <div>
            <MoltBadge tone="default">INSTALLATION &amp; AGENT SKILLS</MoltBadge>
            <h1 className="text-3xl sm:text-4xl font-black mt-2">10 秒接入你的项目与 Coding Agent</h1>
            <p className="text-sm opacity-75 mt-1.5">
              像 shadcn/ui 一样零黑盒依赖：全部 178 个组件源码与 58 张高清透明 3D 精灵图直接拷入你的工程目录，自由二创。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <MoltCard title="1. 给 Coding Agent 安装视觉记忆" subtitle="Claude Code · Codex · Cursor · Antigravity">
              <MoltCodeBlock
                language="bash"
                filename="terminal"
                code={`# 安装 molt-ui / molt-naiwa / molt-y2k 三个官方 Skill\nnpx skills add yushui2022/Molt-UI\n\n# 示例 Prompt：\n"使用 molt-ui 的 3D 奶娃组件（NaiwaButtCloseButton,\nNaiwaJawDropSelect, NaiwaStretchMouthInput, NaiwaPancakeButton）\n帮我重构个人设置弹窗，彻底干掉原本的紫蓝渐变塑料风。"`}
              />
            </MoltCard>

            <MoltCard title="2. 在 React / Next.js / Vite 中拷入源码" subtitle="Zero Lock-in Copy & Paste CLI">
              <MoltCodeBlock
                language="bash"
                filename="install.sh"
                code={`# 一键拷入全部 178 个组件与 58 张 3D 透明精灵图到你的项目\nnpx github:yushui2022/Molt-UI add src/components/molt\n\n# 根组件包裹 MoltProvider 即可全局或局部切换皮肤：\nimport { MoltProvider, NaiwaNostrilOutletSwitch, NaiwaSwallowedCard } from '@/components/molt';`}
              />
            </MoltCard>
          </div>

          <MoltCard title="Molt-UI 双宇宙设计宣言海报" subtitle="3D Naiwa Soft-Clay × Y2K Liquid Chrome">
            <div className="overflow-hidden rounded-2xl border border-current/10">
              <img src="/assets/hero-banner.jpg?v=2" alt="Molt-UI Banner" className="w-full h-auto block" />
            </div>
          </MoltCard>
        </main>
      )}

      {/* CLEAN EDITORIAL FOOTER */}
      <footer
        className={cn(
          'mt-12 py-10 px-4 sm:px-6 border-t text-xs',
          isNaiwa && 'border-[#EFE0B8] bg-[#FFFDF9] text-[#8C6D3F]',
          isY2K && 'border-[#1E2F66] bg-[#040611] text-slate-400 font-mono',
          isSlop && 'border-slate-200 bg-white text-slate-500'
        )}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold">
            <span>Molt-UI v0.3</span>
            <span>·</span>
            <span>178 Multi-Universe Components</span>
            <span>·</span>
            <span>MIT License</span>
          </div>
          <div>
            Built by{' '}
            <a
              href="https://github.com/yushui2022"
              target="_blank"
              rel="noreferrer"
              className="font-bold underline hover:opacity-80"
            >
              Orlando Liu (@yushui2022)
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
