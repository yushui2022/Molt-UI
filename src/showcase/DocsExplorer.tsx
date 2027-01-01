import React, { useState } from 'react';
import {
  Bell,
  Download,
  Heart,
  Plus,
  Search,
  Settings,
  Sparkles,
  Trash2,
  Wand2,
} from 'lucide-react';
import {
  useMolt,
  MoltAccordion,
  MoltAlert,
  MoltAudioPlayer,
  MoltAvatar,
  MoltAvatarGroup,
  MoltBadge,
  MoltBreadcrumb,
  MoltButton,
  MoltButtonGroup,
  MoltCard,
  MoltChatBubble,
  MoltCheckbox,
  MoltDrawer,
  MoltDropdownMenu,
  MoltEmptyState,
  MoltEyes,
  MoltIconButton,
  MoltInput,
  MoltKbd,
  MoltModal,
  MoltNavbar,
  MoltOTPInput,
  MoltPagination,
  MoltProgress,
  MoltRadioGroup,
  MoltReactionButton,
  MoltSelect,
  MoltSkeleton,
  MoltSlider,
  MoltSpinner,
  MoltStatCard,
  MoltStepper,
  MoltSwitch,
  MoltTable,
  MoltTabs,
  MoltTagInput,
  MoltTextarea,
  MoltToast,
  MoltTooltip,
  // Wave 1 & 2 Surreal 3D (22)
  NaiwaAwoogaButton,
  NaiwaBellyRollsAccordion,
  NaiwaBiteChainTabs,
  NaiwaButtCloseButton,
  NaiwaButtSmashDelete,
  NaiwaCentipedeProgress,
  NaiwaCursedModal,
  NaiwaFootKickPagination,
  NaiwaHeadStuckToast,
  NaiwaJawDropSelect,
  NaiwaLongArmDropdown,
  NaiwaLongNeckSlider,
  NaiwaMultiChinStepper,
  NaiwaMutantCapsules,
  NaiwaNavelPopover,
  NaiwaOuroborosSpinner,
  NaiwaOwlKnob,
  NaiwaPancakeButton,
  NaiwaSplitLegsSwitch,
  NaiwaStompCheckbox,
  NaiwaStretchMouthInput,
  NaiwaTongueScroll,
  // Module 1: Head, Teeth, Nostrils, Brain & Cheeks (16)
  NaiwaNostrilOutletSwitch,
  NaiwaNostrilDualInput,
  NaiwaSneezeClearButton,
  NaiwaTeethRating,
  NaiwaTeethPianoSynth,
  NaiwaBitmaskTeethPicker,
  NaiwaOpenBrainMemoryMeter,
  NaiwaPromptInjectorSkull,
  NaiwaBrainFreezeToggle,
  NaiwaCheekPuffStorage,
  NaiwaBreathHoldCountdown,
  NaiwaCheekPullElasticSlider,
  NaiwaEmptyHeadTunnelToggle,
  NaiwaQTipCacheCleaner,
  NaiwaTongueColorLicker,
  NaiwaForeheadSlapCaptcha,
  // Module 2: Eyeballs & Pupils (15)
  NaiwaCrossEyedSlider,
  NaiwaEyeballClock,
  NaiwaDualEyeJoystick,
  NaiwaHypnoLoadingEyes,
  NaiwaEyeRollSelect,
  NaiwaPupilDilateSensitivity,
  NaiwaSlotMachineEyes,
  NaiwaWinkPasswordReveal,
  NaiwaThreeEyeTrafficLight,
  NaiwaStaringContestTimer,
  NaiwaAwoogaDiffCompare,
  NaiwaBloodshotOvertimeAlert,
  NaiwaRadarScannerEyes,
  NaiwaBinaryEyeByte,
  NaiwaSleepyEyelidDimmer,
  // Module 3: Swallowed Screen Torso, Belly Pouch, Zipper & Stomach (16)
  NaiwaSwallowedCard,
  NaiwaFlyingSquirrelTextarea,
  NaiwaBellyPouchDropzone,
  NaiwaPouchSecretKeyVault,
  NaiwaBellyZipperDisclosure,
  NaiwaDigestionVerticalSlider,
  NaiwaStomachAcidProgress,
  NaiwaBellyTattooTagEditor,
  NaiwaHeartbeatMonitorBelly,
  NaiwaSixPackGridMenu,
  NaiwaNavelLintCleaner,
  NaiwaNavelDialLock,
  NaiwaXRayRibcageInspector,
  NaiwaBellyClipboardToast,
  NaiwaPregnantBatchQueue,
  NaiwaBellyTerminalConsole,
  // Module 4: Coal Palm, Bicep, Tug-of-War & Feet (15)
  NaiwaFingerCountRating,
  NaiwaPalmRadialMenu,
  NaiwaHighFiveSubmit,
  NaiwaBicepPowerTier,
  NaiwaTugOfWarSplitSlider,
  NaiwaABVoteTug,
  NaiwaSplitsDualRangeSlider,
  NaiwaFootprintStepTracker,
  NaiwaScratchItchRefresh,
  NaiwaArmpitThermometer,
  NaiwaFingerSnapUndo,
  NaiwaToeKickCounter,
  NaiwaClapApplauseButton,
  NaiwaRockPaperPaw,
  NaiwaLongArmGrabberDrawer,
  // Module 5: O-Ring Body, Backbend Arch, Pancake Stack & Spring (15)
  NaiwaDonutRingProgress,
  NaiwaBodyRingAvatar,
  NaiwaPortalDropRing,
  NaiwaBackbendSpeedometer,
  NaiwaBridgeRouteSwitch,
  NaiwaPancakeStackMenu,
  NaiwaPancakeLayerPicker,
  NaiwaSlinkySpringBackToTop,
  NaiwaSpringAccordionList,
  NaiwaHandstandSortToggle,
  NaiwaVLegsDivider,
  NaiwaPaperDollStepper,
  NaiwaPaperDollBreadcrumb,
  NaiwaTotemPoleBarChart,
  NaiwaWheelbarrowTransfer,
  // Module 6: Twin Butt Cheeks, Mouth Bubble, Poot Cloud & Colony (15)
  NaiwaButtCheekSegmented,
  NaiwaButtBongoPad,
  NaiwaBlownBubbleChat,
  NaiwaBlownBubbleTooltip,
  NaiwaBubblePopConfirm,
  NaiwaPootCloudToast,
  NaiwaPootTagGenerator,
  NaiwaExhaustRateLimiter,
  NaiwaCentipedeTrainCarousel,
  NaiwaFatRollProgressStack,
  NaiwaHipDropSubmitModal,
  NaiwaButtPeekBackDrawer,
  NaiwaConjoinedTwinDiff,
  NaiwaBellyButtonRadioGroup,
  NaiwaMoltMetamorphosisStage,
  // Primitives & Specials (22)
  NaiwaBellyButton,
  NaiwaBellyCheck,
  NaiwaBellyDrum,
  NaiwaCascaderDropdown,
  NaiwaCompanion,
  NaiwaDanmaku,
  NaiwaDynamicCapsule,
  NaiwaFilterCapsules,
  NaiwaFloatingActionPill,
  NaiwaFoodDropzone,
  NaiwaLaughMeter,
  NaiwaMoodSelector,
  NaiwaMultiSelect,
  NaiwaPeeker,
  NaiwaSausageFrame,
  NaiwaSearchCapsule,
  NaiwaSelect,
  NaiwaSplitButton,
  NaiwaStampCard,
  NaiwaStatusCapsule,
  NaiwaStepperCapsule,
  NaiwaThoughtCloud,
  NaiwaTogglePillButton,
} from '@/registry/molt';
import { StudioStage } from './StudioStage';
import { cn } from '@/lib/utils';

export type DocsSectionId =
  | 'all'
  | 'head-anatomy'
  | 'eyeball-anatomy'
  | 'torso-anatomy'
  | 'limb-anatomy'
  | 'acrobat-anatomy'
  | 'posterior-anatomy'
  | 'buttons'
  | 'capsules'
  | 'inputs'
  | 'selects'
  | 'controls'
  | 'navigation'
  | 'overlays'
  | 'feedback'
  | 'data-ai';

export const DOCS_SIDEBAR_GROUPS: {
  groupTitle: string;
  items: { id: DocsSectionId; label: string; count: number; hot?: string }[];
}[] = [
  {
    groupTitle: '全量组件总览 (178 Registry)',
    items: [{ id: 'all', label: '全部 178 个组件总览', count: 178, hot: '2× 翻倍' }],
  },
  {
    groupTitle: '奶娃肉身解剖构建系 (Body-Built · 114)',
    items: [
      { id: 'head-anatomy', label: '颅腔·八颗牙·双鼻孔·鼓腮', count: 16, hot: 'NEW' },
      { id: 'eyeball-anatomy', label: '双眼窝·斗鸡眼·瞳孔钟表', count: 15, hot: 'NEW' },
      { id: 'torso-anatomy', label: '吞屏躯干·袋鼠肚兜·剖腹拉链', count: 16, hot: 'NEW' },
      { id: 'limb-anatomy', label: '挖煤五指掌·麒麟臂·双娃拔河', count: 15, hot: 'NEW' },
      { id: 'acrobat-anatomy', label: '弯腰圆环·下腰拱桥·三层肉饼', count: 15, hot: 'NEW' },
      { id: 'posterior-anatomy', label: '双臀瓣·吹泡泡嘴·放屁通知云', count: 15, hot: 'NEW' },
    ],
  },
  {
    groupTitle: '完整前端职能体系 (UI Domains · 86)',
    items: [
      { id: 'buttons', label: '按钮与屁股关闭键 Buttons', count: 11, hot: '3D' },
      { id: 'capsules', label: '胶囊·徽章·连体标签 Pills', count: 8 },
      { id: 'inputs', label: '腊肠框·吞屏框·方肚验证码', count: 6, hot: '3D' },
      { id: 'selects', label: '脱臼下巴与级联菜单 Selects', count: 7, hot: '3D' },
      { id: 'controls', label: '长脖子滑块·劈叉开关·旋钮', count: 10, hot: '3D' },
      { id: 'navigation', label: '大脚踢头分页·肥肚腩手风琴', count: 10 },
      { id: 'overlays', label: '弹窗·抽屉·肚脐气泡·卡片', count: 9 },
      { id: 'feedback', label: '咬屁股加载·毛毛虫进度·倒栽葱', count: 9 },
      { id: 'data-ai', label: '数据表格·AI推理链·四态桌宠', count: 16 },
    ],
  },
];

export function DocsExplorer({
  initialSection = 'head-anatomy',
  onOpenCommandPalette,
}: {
  initialSection?: DocsSectionId;
  onOpenCommandPalette: () => void;
}) {
  const { skin } = useMolt();
  const [section, setSection] = useState<DocsSectionId>(initialSection);
  const [search, setSearch] = useState('');

  // Existing interactive states
  const [buttDismissed, setButtDismissed] = useState(false);
  const [cursedModal, setCursedModal] = useState(false);
  const [jawVal, setJawVal] = useState('throat-1');
  const [mouthVal, setMouthVal] = useState('往被 3D 挖煤黑手扯开的大嘴里塞字...');
  const [neckLen, setNeckLen] = useState(68);
  const [splitOn, setSplitOn] = useState(true);
  const [biteTab, setBiteTab] = useState('t1');
  const [stomp1, setStomp1] = useState(true);
  const [owlVal, setOwlVal] = useState(50);
  const [chins, setChins] = useState(3);
  const [kickPage, setKickPage] = useState(2);

  const [togglePill, setTogglePill] = useState(true);
  const [filterIds, setFilterIds] = useState(['belly', 'paw']);
  const [stepQty, setStepQty] = useState(3);
  const [nwSel, setNwSel] = useState('duang');
  const [nwMulti, setNwMulti] = useState(['capsule', 'dropdown']);
  const [nwCascade, setNwCascade] = useState<[string, string]>(['naiwa', 'butt-close']);
  const [eyeSearch, setEyeSearch] = useState('');

  const [segMode, setSegMode] = useState('preview');
  const [coreInput, setCoreInput] = useState('纯正奶娃_肉身组件');
  const [coreMemo, setCoreMemo] = useState(
    '不是拿个方框贴个奶娃，而是奶娃直接把整块 16:9 文本框生吞进了肚皮里！'
  );
  const [coreSel, setCoreSel] = useState('naiwa-3d');
  const [coreSwitch, setCoreSwitch] = useState(true);
  const [coreChk, setCoreChk] = useState(true);
  const [coreRadio, setCoreRadio] = useState('soft3d');
  const [coreSlider, setCoreSlider] = useState(72);
  const [coreOtp, setCoreOtp] = useState('2027');
  const [coreTags, setCoreTags] = useState(['Molt-UI', '178组件', '肉身构建', '零背刺']);
  const [navTab, setNavTab] = useState('docs');
  const [coreTab, setCoreTab] = useState('preview');
  const [corePage, setCorePage] = useState(2);
  const [coreStep, setCoreStep] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [coreProg, setCoreProg] = useState(72);

  const isNaiwa = skin === 'naiwa';
  const isY2K = skin === 'y2k';
  const isSlop = skin === 'slop';

  const q = search.trim().toLowerCase();
  const show = (sec: DocsSectionId, keywords: string) => {
    if (q) return keywords.toLowerCase().includes(q);
    if (section === 'all') return true;
    return section === sec;
  };

  const currentMeta = DOCS_SIDEBAR_GROUPS.flatMap((g) => g.items).find((i) => i.id === section);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* =====================================================================
       * LEFT STICKY DOCUMENTATION SIDEBAR (16 Sections · 178 Components)
       * =================================================================== */}
      <aside className="lg:col-span-3 lg:sticky lg:top-20 space-y-4">
        {isNaiwa ? (
          <NaiwaSausageFrame
            size="sm"
            onButtClick={search ? () => setSearch('') : undefined}
            showClearHint={Boolean(search)}
          >
            <Search className="w-3.5 h-3.5 opacity-45 shrink-0" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜 178 个奶娃组件..."
              className="w-full bg-transparent text-xs font-bold text-[#4A3510] placeholder:text-[#B59A6D] focus:outline-none"
            />
          </NaiwaSausageFrame>
        ) : (
          <div className="relative">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜索 178 个组件..."
              className={cn(
                'w-full pl-9 pr-3 py-2.5 text-xs transition-all focus:outline-none',
                isY2K &&
                  'rounded-[2px] bg-[#060A1C] border border-[#24366E] text-[#CCFF00] placeholder:text-slate-500 font-mono focus:border-[#00F0FF]',
                isSlop &&
                  'rounded-lg bg-white border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:border-indigo-500'
              )}
            />
            <Search className="w-3.5 h-3.5 opacity-45 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        )}

        <nav
          className={cn(
            'p-3 space-y-4 max-h-[calc(100vh-150px)] overflow-y-auto',
            isNaiwa && 'rounded-[26px] bg-[#FFFDF8]/95 border border-[#EFE0B8] shadow-sm',
            isY2K && 'rounded-[3px] bg-[#070C1F] border border-[#1E2F66]',
            isSlop && 'rounded-2xl bg-white border border-slate-200/90'
          )}
        >
          {DOCS_SIDEBAR_GROUPS.map((grp) => (
            <div key={grp.groupTitle} className="space-y-1">
              <div
                className={cn(
                  'px-2.5 py-1 text-[11px] font-black uppercase tracking-wider',
                  isNaiwa && 'text-[#9C7B48]',
                  isY2K && 'text-[#00F0FF]/70 font-mono',
                  isSlop && 'text-slate-400 font-semibold'
                )}
              >
                {grp.groupTitle}
              </div>

              {grp.items.map((item) => {
                const active = !q && section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSearch('');
                      setSection(item.id);
                    }}
                    className={cn(
                      'w-full flex items-center justify-between gap-2 px-3 py-2 text-xs text-left cursor-pointer transition-all',
                      isNaiwa &&
                        (active
                          ? 'rounded-xl bg-gradient-to-r from-[#FFE57F] to-[#FFC82C] text-[#4A3208] font-black shadow-sm'
                          : 'rounded-xl text-[#5C4014] font-bold hover:bg-[#FFF5D4]'),
                      isY2K &&
                        (active
                          ? 'rounded-[2px] bg-[#00F0FF] text-black font-mono font-bold shadow-[0_0_10px_rgba(0,240,255,0.45)]'
                          : 'rounded-[2px] text-slate-300 font-mono hover:bg-[#111B3E] hover:text-white'),
                      isSlop &&
                        (active
                          ? 'rounded-lg bg-indigo-50 text-indigo-700 font-semibold'
                          : 'rounded-lg text-slate-600 font-medium hover:bg-slate-50')
                    )}
                  >
                    <span className="truncate flex items-center gap-1.5">
                      <span>{item.label}</span>
                      {item.hot && (
                        <span
                          className={cn(
                            'px-1.5 py-0.2 text-[9px] font-black rounded-full',
                            isNaiwa &&
                              (active
                                ? 'bg-white/85 text-[#4A3208]'
                                : item.hot === 'NEW'
                                ? 'bg-[#E04F4F] text-white'
                                : 'bg-[#FFE484] text-[#5C3D08]'),
                            isY2K && 'bg-[#FF2A85] text-white rounded-[2px]',
                            isSlop && 'bg-indigo-100 text-indigo-700'
                          )}
                        >
                          {item.hot}
                        </span>
                      )}
                    </span>
                    <span className="text-[11px] font-mono opacity-60 shrink-0">{item.count}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>

      {/* =====================================================================
       * RIGHT MAIN STUDIO DOCUMENTATION STAGE (178 Components)
       * =================================================================== */}
      <div className="lg:col-span-9 space-y-6">
        <div
          className={cn(
            'flex flex-wrap items-center justify-between gap-3 pb-4 border-b',
            isNaiwa && 'border-[#EFE0B8]',
            isY2K && 'border-[#1E2F66]',
            isSlop && 'border-slate-200'
          )}
        >
          <div>
            <h2
              style={{
                fontFamily: isY2K
                  ? "'Orbitron', sans-serif"
                  : isNaiwa
                  ? "'Fredoka', 'PingFang SC', sans-serif"
                  : undefined,
              }}
              className="text-2xl font-black tracking-tight"
            >
              {q ? `搜索结果：“${search}”` : currentMeta?.label}
            </h2>
            <p className="text-xs opacity-75 mt-1">
              拒绝「普通方框配个贴纸」—— 114 款解剖级控件直接生长在奶娃的<strong>鼻孔、八颗大白牙、天灵盖、双眼窝、袋鼠肚兜、五指挖煤掌、弯腰圆环与双瓣翘臀</strong>上！
            </p>
          </div>

          {!q && section !== 'all' && (
            <button
              type="button"
              onClick={() => setSection('all')}
              className={cn(
                'px-3.5 py-1.5 text-xs font-black cursor-pointer transition-all',
                isNaiwa && 'rounded-full bg-[#FFE484] text-[#4A3208] hover:bg-[#FFD54F] shadow-sm',
                isY2K && 'rounded-[2px] bg-[#00F0FF] text-black font-mono',
                isSlop && 'rounded-lg bg-indigo-600 text-white'
              )}
            >
              展开全部 178 个组件 →
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
          {/* =================================================================
           * NEW SECTION A: HEAD, CRANIUM, NOSTRILS, 8-TEETH & CHEEKS (16)
           * =============================================================== */}
          {show('head-anatomy', 'NaiwaNostrilOutletSwitch 双鼻孔两孔插座通电开关 nostril plug switch') && (
            <StudioStage
              componentName="NaiwaNostrilOutletSwitch"
              zhTitle="双鼻孔 220V 两孔插座通电开关"
              description="仰头露出的两个对称黑鼻孔天然就是两孔电源插座！点击把双脚插头直接捅进鼻孔通电。"
              badge="Body-Built"
              badgeTone="3d"
              propsList={['plugged?: boolean', 'onChange?: (b) => void', 'label?: string']}
              code={`<NaiwaNostrilOutletSwitch label="脑电波 API 插座" />`}
            >
              <NaiwaNostrilOutletSwitch />
            </StudioStage>
          )}

          {show('head-anatomy', 'NaiwaNostrilDualInput NaiwaSneezeClearButton 左右鼻孔双孔输入 挠鼻孔打喷嚏重置') && (
            <StudioStage
              componentName="NaiwaNostrilDualInput & SneezeClear"
              zhTitle="左/右鼻孔双孔输入器 & 连挠三下鼻孔打喷嚏重置键"
              description="直接在左鼻孔填 IP、右鼻孔填端口；连挠 3 下鼻孔触发「阿嚏！」清空防误触。"
              badge="2 Nostril Controls"
              badgeTone="3d"
              propsList={['leftValue', 'rightValue', 'onSneeze']}
              code={`<NaiwaNostrilDualInput leftValue="127" rightValue="5173" />\n<NaiwaSneezeClearButton />`}
            >
              <div className="flex flex-col items-center gap-3">
                <NaiwaNostrilDualInput />
                <NaiwaSneezeClearButton />
              </div>
            </StudioStage>
          )}

          {show('head-anatomy', 'NaiwaTeethPianoSynth 八颗大白牙可弹奏合成器电子琴 teeth piano synth') && (
            <StudioStage
              componentName="NaiwaTeethPianoSynth"
              zhTitle="弹奏奶娃八颗 3D 大白牙电子琴"
              description="咧嘴露出的 8 颗大白牙就是 C 大调八度琴键（Do–Do+），点击每颗牙齿实时发声回弹！"
              badge="WebAudio Teeth"
              badgeTone="3d"
              propsList={['className?: string']}
              code={`<NaiwaTeethPianoSynth />`}
            >
              <NaiwaTeethPianoSynth />
            </StudioStage>
          )}

          {show('head-anatomy', 'NaiwaTeethRating NaiwaBitmaskTeethPicker 打掉几颗门牙星级评分 拔牙式星期排班') && (
            <StudioStage
              componentName="NaiwaTeethRating & BitmaskTeethPicker"
              zhTitle="「打豁几颗门牙」评分器 & 拔牙式星期值班多选器"
              description="告别俗套五角星：差评直接把奶娃的大白牙打豁变黑洞；排班器点哪颗牙拔哪天班！"
              badge="2 Teeth Controls"
              badgeTone="3d"
              propsList={['value?: number (0..8)', 'defaultDays?: number[]']}
              code={`<NaiwaTeethRating value={6} />\n<NaiwaBitmaskTeethPicker />`}
            >
              <div className="space-y-4 w-full flex flex-col items-center">
                <NaiwaTeethRating />
                <NaiwaBitmaskTeethPicker />
              </div>
            </StudioStage>
          )}

          {show('head-anatomy', 'NaiwaOpenBrainMemoryMeter NaiwaPromptInjectorSkull 掀开天灵盖脑容量水位 往脑壳灌提示词') && (
            <StudioStage
              componentName="NaiwaOpenBrainMemoryMeter & PromptInjectorSkull"
              zhTitle="掀天灵盖脑浆容量计 & 往脑壳碗里灌 System Prompt"
              description="光滑秃头天灵盖直接掀开 70°：一边实时显示粉红麻薯脑浆占用水位，一边直接往脑壳里丢指令胶囊！"
              badge="2 Open-Skull"
              badgeTone="3d"
              span="wide"
              propsList={['percent?: number', 'defaultThoughts?: string[]']}
              code={`<NaiwaOpenBrainMemoryMeter percent={74} />\n<NaiwaPromptInjectorSkull />`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full items-center justify-items-center">
                <NaiwaOpenBrainMemoryMeter />
                <NaiwaPromptInjectorSkull />
              </div>
            </StudioStage>
          )}

          {show('head-anatomy', 'NaiwaCheekPuffStorage NaiwaBreathHoldCountdown NaiwaCheekPullElasticSlider 仓鼠鼓腮帮存储 憋气番茄钟 捏麻薯脸皮滑块') && (
            <StudioStage
              componentName="CheekPuffStorage · BreathHoldCountdown · CheekPullSlider"
              zhTitle="仓鼠鼓腮帮双缓存球 · 憋气倒计时 · 挖煤手捏麻薯脸皮滑块"
              description="数据越多两边腮帮子鼓得越圆；专注计时靠奶娃憋气；滑块直接用挖煤黑手把脸皮扯长！"
              badge="3 Cheek Physics"
              badgeTone="3d"
              span="wide"
              propsList={['leftPct', 'rightPct', 'seconds', 'value']}
              code={`<NaiwaCheekPuffStorage />\n<NaiwaBreathHoldCountdown seconds={10} />\n<NaiwaCheekPullElasticSlider />`}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full items-center justify-items-center">
                <NaiwaCheekPuffStorage />
                <NaiwaCheekPullElasticSlider />
                <NaiwaBreathHoldCountdown />
              </div>
            </StudioStage>
          )}

          {show('head-anatomy', 'NaiwaBrainFreezeToggle NaiwaEmptyHeadTunnelToggle NaiwaQTipCacheCleaner NaiwaTongueColorLicker NaiwaForeheadSlapCaptcha 左耳进右耳出穿脑空洞 棉签掏脑清缓存 伸舌舔色卡 拍秃脑门验证') && (
            <StudioStage
              componentName="EmptyHeadTunnel · QTipCleaner · TongueColorLicker · ForeheadSlap"
              zhTitle="左耳进右耳出穿脑隧道 · 棉签捅脑清缓存 · 舌尖舔色品鉴 · 拍光头验证"
              description="脑壳左右贯穿透明大洞实现免打扰与棉签搓洗清垃圾，伸舌头尝出紫蓝塑料味，连拍三下大光头开机。"
              badge="5 Head Controls"
              badgeTone="3d"
              span="wide"
              propsList={['ignoreAll?: boolean', 'className?: string']}
              code={`<NaiwaEmptyHeadTunnelToggle />\n<NaiwaQTipCacheCleaner />\n<NaiwaTongueColorLicker />\n<NaiwaForeheadSlapCaptcha />`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full items-center justify-items-center">
                <div className="space-y-3 flex flex-col items-center">
                  <NaiwaBrainFreezeToggle />
                  <NaiwaEmptyHeadTunnelToggle />
                  <NaiwaForeheadSlapCaptcha />
                </div>
                <div className="flex flex-wrap items-center justify-center gap-5">
                  <NaiwaQTipCacheCleaner />
                  <NaiwaTongueColorLicker />
                </div>
              </div>
            </StudioStage>
          )}

          {/* =================================================================
           * NEW SECTION B: EYEBALL SOCKETS & PUPIL INSTRUMENTS (15)
           * =============================================================== */}
          {show('eyeball-anatomy', 'NaiwaCrossEyedSlider NaiwaEyeballClock 斗鸡眼外斜视对焦滑块 左眼时针右眼分针机械表') && (
            <StudioStage
              componentName="NaiwaCrossEyedSlider & NaiwaEyeballClock"
              zhTitle="斗鸡眼 ↔ 外斜视对焦滑块 & 左眼时针·右眼分针活体钟表"
              description="在两颗无瞳孔 3D 豆绿眼球内部直接驱动瞳孔做斗鸡眼对焦，或充当实时走字的时针与分针！"
              badge="2 Eyeball Dials"
              badgeTone="3d"
              propsList={['value?: number', 'onChange?: (n) => void']}
              code={`<NaiwaCrossEyedSlider />\n<NaiwaEyeballClock />`}
            >
              <div className="flex flex-wrap items-center justify-around gap-4 w-full">
                <NaiwaCrossEyedSlider />
                <NaiwaEyeballClock />
              </div>
            </StudioStage>
          )}

          {show('eyeball-anatomy', 'NaiwaDualEyeJoystick NaiwaPupilDilateSensitivity 眼珠 2D 坐标摇杆 瞳孔放大地震 Temperature') && (
            <StudioStage
              componentName="NaiwaDualEyeJoystick & PupilDilateSensitivity"
              zhTitle="按住眼眶直接拖眼珠 2D 摇杆 & 瞳孔地震 Temperature 调节器"
              description="鼠标按住脸盘任意方向拖拽双瞳输出 (X,Y) 向量；调高大模型 Temperature 时黑瞳孔放大成珍珠奶茶并剧烈地震！"
              badge="2 Ocular Inputs"
              badgeTone="3d"
              propsList={['onChange?: ({x,y}) => void', 'temperature?: number']}
              code={`<NaiwaDualEyeJoystick />\n<NaiwaPupilDilateSensitivity temperature={1.2} />`}
            >
              <div className="flex flex-wrap items-center justify-around gap-4 w-full">
                <NaiwaDualEyeJoystick />
                <NaiwaPupilDilateSensitivity />
              </div>
            </StudioStage>
          )}

          {show('eyeball-anatomy', 'NaiwaEyeRollSelect NaiwaSlotMachineEyes NaiwaSleepyEyelidDimmer 翻白眼无语选择器 眼珠老虎机 眼皮打架调光器') && (
            <StudioStage
              componentName="EyeRollSelect · SlotMachineEyes · SleepyEyelidDimmer"
              zhTitle="四档翻白眼无语选择器 · 双眼老虎机拉霸 · 困成死鱼眼皮调光器"
              description="从微翻白眼一路翻到后脑勺；拉霸让左右眼眶摇奖暴击；拉低亮度时 3D 金色上眼皮缓缓垂落合眼睡死。"
              badge="3 Eye Widgets"
              badgeTone="3d"
              span="wide"
              propsList={['brightness?: number']}
              code={`<NaiwaEyeRollSelect />\n<NaiwaSlotMachineEyes />\n<NaiwaSleepyEyelidDimmer brightness={40} />`}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full items-center justify-items-center">
                <NaiwaEyeRollSelect />
                <NaiwaSlotMachineEyes />
                <NaiwaSleepyEyelidDimmer />
              </div>
            </StudioStage>
          )}

          {show('eyeball-anatomy', 'NaiwaHypnoLoadingEyes NaiwaWinkPasswordReveal NaiwaThreeEyeTrafficLight NaiwaStaringContestTimer NaiwaAwoogaDiffCompare NaiwaBloodshotOvertimeAlert NaiwaRadarScannerEyes NaiwaBinaryEyeByte 蚊香催眠眼 睁一只眼密码框 三眼信号灯 对视计时 红血丝 声呐 二进制眼') && (
            <StudioStage
              componentName="8 Ocular Status, Security & Binary Eye Controls"
              zhTitle="睁一只眼偷看密码 · 双眼二进制拨码 · 蚊香催眠 · 声呐眼 · 红血丝告警 · 对视挑战"
              badge="8 Eye Controls"
              badgeTone="3d"
              span="wide"
              propsList={['defaultValue?: string', 'state?: "green"|"yellow"|"red"']}
              code={`<NaiwaWinkPasswordReveal />\n<NaiwaBinaryEyeByte />\n<NaiwaThreeEyeTrafficLight />\n<NaiwaRadarScannerEyes />`}
            >
              <div className="w-full space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center justify-items-center">
                  <NaiwaHypnoLoadingEyes />
                  <NaiwaBinaryEyeByte />
                  <NaiwaStaringContestTimer />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <NaiwaWinkPasswordReveal />
                  <NaiwaThreeEyeTrafficLight />
                  <NaiwaRadarScannerEyes />
                  <NaiwaBloodshotOvertimeAlert />
                </div>
                <div className="flex justify-center">
                  <NaiwaAwoogaDiffCompare />
                </div>
              </div>
            </StudioStage>
          )}

          {/* =================================================================
           * NEW SECTION C: SWALLOWED-SCREEN TORSO, BELLY POUCH & ZIPPER (16)
           * =============================================================== */}
          {show('torso-anatomy', 'NaiwaSwallowedCard NaiwaFlyingSquirrelTextarea 一口吞下显示屏肉身卡片 四肢扯平飞鼠大肚皮画布') && (
            <StudioStage
              componentName="NaiwaSwallowedCard & FlyingSquirrelTextarea"
              zhTitle="一口生吞 16:9 屏幕的肉身卡片 & 四肢摊平飞鼠皮大肚皮手写画布"
              description="彻底告别『方框+贴纸』：整个容器本身就是吞下屏幕撑成长方形的奶娃躯干，或被拽向四角摊平的大白肚皮！"
              badge="2 Full-Body Canvases"
              badgeTone="3d"
              span="wide"
              propsList={['title?: string', 'defaultValue?: string']}
              code={`<NaiwaSwallowedCard title="真·肉身卡片">...</NaiwaSwallowedCard>\n<NaiwaFlyingSquirrelTextarea />`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full items-center">
                <NaiwaSwallowedCard />
                <NaiwaFlyingSquirrelTextarea />
              </div>
            </StudioStage>
          )}

          {show('torso-anatomy', 'NaiwaBellyPouchDropzone NaiwaBellyZipperDisclosure 双手扒开袋鼠肚兜文件袋 拉开肚皮拉链剖腹看配置') && (
            <StudioStage
              componentName="NaiwaBellyPouchDropzone & BellyZipperDisclosure"
              zhTitle="双手扒开袋鼠肚兜文件袋 & 竖拉肚皮拉链剖腹配置窗"
              description="两只挖煤黑手把肚皮正中央扒出一道袋鼠育儿袋塞文件；或者直接拉开肚皮上的 3D 金属拉链查看隐藏 JSON。"
              badge="2 Belly Pockets"
              badgeTone="3d"
              propsList={['secretJson?: string']}
              code={`<NaiwaBellyPouchDropzone />\n<NaiwaBellyZipperDisclosure />`}
            >
              <div className="flex flex-wrap items-start justify-around gap-4 w-full">
                <NaiwaBellyPouchDropzone />
                <NaiwaBellyZipperDisclosure />
              </div>
            </StudioStage>
          )}

          {show('torso-anatomy', 'NaiwaDigestionVerticalSlider NaiwaSixPackGridMenu 食道直通胃袋纵向消化推子 伪造六块腹肌启动器') && (
            <StudioStage
              componentName="NaiwaDigestionVerticalSlider & SixPackGridMenu"
              zhTitle="胃袋纵向消化水位推子 & 大肥肚强画「六块腹肌」启动九宫格"
              description="上下拖动透明胃袋槽调节饱腹水位；在圆滚滚白肚皮上硬勒出 6 块腹肌充当快捷入口网格。"
              badge="2 Stomach UIs"
              badgeTone="3d"
              propsList={['value?: number', 'items?: string[]']}
              code={`<NaiwaDigestionVerticalSlider value={65} />\n<NaiwaSixPackGridMenu />`}
            >
              <div className="flex flex-wrap items-center justify-around gap-4 w-full">
                <NaiwaDigestionVerticalSlider />
                <NaiwaSixPackGridMenu />
              </div>
            </StudioStage>
          )}

          {show('torso-anatomy', 'NaiwaBellyTerminalConsole NaiwaHeartbeatMonitorBelly NaiwaBellyTattooTagEditor 吞进肚里的黑客终端 肚皮心电图 肚皮纹身贴') && (
            <StudioStage
              componentName="BellyTerminalConsole · HeartbeatBelly · BellyTattooEditor"
              zhTitle="吞进胃里的交互命令行终端 · 肚皮实时心电图 · 大肚皮纹身贴标签板"
              badge="3 Screen-Belly UIs"
              badgeTone="3d"
              span="wide"
              propsList={['bpm?: number']}
              code={`<NaiwaBellyTerminalConsole />\n<NaiwaHeartbeatMonitorBelly />\n<NaiwaBellyTattooTagEditor />`}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full items-center">
                <NaiwaBellyTerminalConsole />
                <NaiwaHeartbeatMonitorBelly />
                <NaiwaBellyTattooTagEditor />
              </div>
            </StudioStage>
          )}

          {show('torso-anatomy', 'NaiwaPouchSecretKeyVault NaiwaStomachAcidProgress NaiwaNavelLintCleaner NaiwaNavelDialLock NaiwaXRayRibcageInspector NaiwaBellyClipboardToast NaiwaPregnantBatchQueue 肚兜密钥袋 胃酸编译 抠肚脐灰 肚脐密码锁 X光透视 揣崽队列') && (
            <StudioStage
              componentName="7 Belly-Vault, Navel-Lock, X-Ray & Pregnant-Queue Controls"
              zhTitle="肚兜 API 密钥袋 · 拧肚脐眼密码锁 · 抠肚脐灰清内存 · X 光拍肚皮 · 揣崽变胖任务队列"
              badge="7 Belly Controls"
              badgeTone="3d"
              span="wide"
              propsList={['secret?: string']}
              code={`<NaiwaPouchSecretKeyVault />\n<NaiwaNavelDialLock />\n<NaiwaXRayRibcageInspector />\n<NaiwaPregnantBatchQueue />`}
            >
              <div className="w-full space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center justify-items-center">
                  <NaiwaNavelDialLock />
                  <NaiwaXRayRibcageInspector />
                  <NaiwaPregnantBatchQueue />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <NaiwaPouchSecretKeyVault />
                  <NaiwaStomachAcidProgress />
                  <NaiwaNavelLintCleaner />
                  <NaiwaBellyClipboardToast />
                </div>
              </div>
            </StudioStage>
          )}

          {/* =================================================================
           * NEW SECTION D: COAL PALM, BICEP, TUG-OF-WAR & FEET (15)
           * =============================================================== */}
          {show('limb-anatomy', 'NaiwaFingerCountRating NaiwaPalmRadialMenu NaiwaHighFiveSubmit 掰五根挖煤手指打分 五指山轮盘菜单 击掌提交') && (
            <StudioStage
              componentName="FingerCountRating · PalmRadialMenu · HighFiveSubmit"
              zhTitle="掰五根挖煤手指打分器 · 五指山指尖快捷轮盘 · 击掌盖手印确认掌"
              description="在一只竖起的 3D 烟熏挖煤手掌上构建评分、扇形指尖悬浮菜单与击掌冲击波确认键！"
              badge="3 Coal-Palm UIs"
              badgeTone="3d"
              span="wide"
              propsList={['value?: number', 'actions?: string[]', 'onConfirm?: () => void']}
              code={`<NaiwaFingerCountRating value={4} />\n<NaiwaPalmRadialMenu />\n<NaiwaHighFiveSubmit />`}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full items-center justify-items-center">
                <NaiwaFingerCountRating />
                <NaiwaPalmRadialMenu />
                <NaiwaHighFiveSubmit />
              </div>
            </StudioStage>
          )}

          {show('limb-anatomy', 'NaiwaTugOfWarSplitSlider NaiwaABVoteTug 两只奶娃拔河双边比例分配器 拔河PK投票台') && (
            <StudioStage
              componentName="NaiwaTugOfWarSplitSlider & NaiwaABVoteTug"
              zhTitle="两只奶娃死命拔河双边资源分配滑块 & 实时拔河投票 PK 条"
              description="两只秃头奶娃锁紧挖煤黑手后仰 35° 死拽：左右拖动直接分配算力权重，或点击帮左边/右边拽一把！"
              badge="2 Tug-of-War"
              badgeTone="3d"
              propsList={['leftLabel', 'rightLabel', 'defaultRatio']}
              code={`<NaiwaTugOfWarSplitSlider leftLabel="放飞整活" rightLabel="严谨搬砖" />\n<NaiwaABVoteTug />`}
            >
              <div className="space-y-4 w-full flex flex-col items-center">
                <NaiwaTugOfWarSplitSlider />
                <NaiwaABVoteTug />
              </div>
            </StudioStage>
          )}

          {show('limb-anatomy', 'NaiwaBicepPowerTier NaiwaSplitsDualRangeSlider 猛男肱二头肌算力档位 双脚大劈叉双滑块区间') && (
            <StudioStage
              componentName="NaiwaBicepPowerTier & SplitsDualRangeSlider"
              zhTitle="猛男金黄肱二头肌算力选择器 & 双脚劈叉 [Min, Max] 区间滑块"
              description="档位越高麒麟臂肌肉越粗越颤抖；左右两只挖煤脚分别充当 Min 与 Max 双滑块劈开胯度！"
              badge="2 Limb Sliders"
              badgeTone="3d"
              propsList={['defaultRange?: [number, number]']}
              code={`<NaiwaBicepPowerTier />\n<NaiwaSplitsDualRangeSlider defaultRange={[20, 82]} />`}
            >
              <div className="space-y-4 w-full flex flex-col items-center">
                <NaiwaBicepPowerTier />
                <NaiwaSplitsDualRangeSlider />
              </div>
            </StudioStage>
          )}

          {show('limb-anatomy', 'NaiwaFootprintStepTracker NaiwaScratchItchRefresh NaiwaArmpitThermometer NaiwaFingerSnapUndo NaiwaToeKickCounter NaiwaClapApplauseButton NaiwaRockPaperPaw NaiwaLongArmGrabberDrawer 泥脚印 挠痒刷新 咯吱窝体温计 打响指撤回 颠球脚 拍巴掌 猜拳 长臂公告') && (
            <StudioStage
              componentName="8 Paw, Footprint, Armpit & Long-Arm Micro-Controls"
              zhTitle="挖煤泥脚印步骤 · 夹咯吱窝体温计 · 打响指撤回 · 颠球飞脚 · 双手鼓掌 · 猜拳甩锅 · 长臂拉帘"
              badge="8 Limb Controls"
              badgeTone="3d"
              span="wide"
              propsList={['celsius?: number', 'steps?: string[]']}
              code={`<NaiwaFootprintStepTracker />\n<NaiwaArmpitThermometer />\n<NaiwaFingerSnapUndo />\n<NaiwaClapApplauseButton />`}
            >
              <div className="w-full space-y-4">
                <NaiwaFootprintStepTracker />
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <NaiwaFingerSnapUndo />
                  <NaiwaToeKickCounter />
                  <NaiwaClapApplauseButton />
                  <NaiwaScratchItchRefresh />
                </div>
                <div className="flex flex-wrap items-start justify-center gap-4">
                  <NaiwaArmpitThermometer />
                  <NaiwaRockPaperPaw />
                  <NaiwaLongArmGrabberDrawer />
                </div>
              </div>
            </StudioStage>
          )}

          {/* =================================================================
           * NEW SECTION E: O-RING BODY, BACKBEND ARCH & ACROBATICS (15)
           * =============================================================== */}
          {show('acrobat-anatomy', 'NaiwaDonutRingProgress NaiwaBodyRingAvatar NaiwaPortalDropRing 弯腰首尾相接 O 型肉身甜甜圈环形图 肉身头像框 穿环投递') && (
            <StudioStage
              componentName="DonutRingProgress · BodyRingAvatar · PortalDropRing"
              zhTitle="弯腰抱脚 O 型肉身环形 KPI 图 · 肉身圆形头像框 · 穿环投篮上传圈"
              description="奶娃把整个金黄身体弯成中空圆环双手抱双脚：中空圆洞内直接承载环形进度、用户头像与投递靶心！"
              badge="3 O-Ring Bodies"
              badgeTone="3d"
              span="wide"
              propsList={['value?: number', 'src?: string']}
              code={`<NaiwaDonutRingProgress value={84} />\n<NaiwaBodyRingAvatar />\n<NaiwaPortalDropRing />`}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full items-center justify-items-center">
                <NaiwaDonutRingProgress />
                <NaiwaBodyRingAvatar />
                <NaiwaPortalDropRing />
              </div>
            </StudioStage>
          )}

          {show('acrobat-anatomy', 'NaiwaBackbendSpeedometer NaiwaBridgeRouteSwitch 体操下腰 180° 拱桥延迟码表 下腰搭桥网关开关') && (
            <StudioStage
              componentName="NaiwaBackbendSpeedometer & BridgeRouteSwitch"
              zhTitle="体操下腰 180° 拱桥延迟码表 & 下腰搭人桥跨机房连通开关"
              description="下腰弓起的半圆白肚皮天然就是 180° 汽车仪表盘弧线；断开开关瞬间奶娃老腰一塌趴扁在地！"
              badge="2 Backbend UIs"
              badgeTone="3d"
              propsList={['ms?: number']}
              code={`<NaiwaBackbendSpeedometer ms={42} />\n<NaiwaBridgeRouteSwitch />`}
            >
              <div className="flex flex-col items-center gap-4">
                <NaiwaBackbendSpeedometer />
                <NaiwaBridgeRouteSwitch />
              </div>
            </StudioStage>
          )}

          {show('acrobat-anatomy', 'NaiwaPancakeStackMenu NaiwaPancakeLayerPicker NaiwaSlinkySpringBackToTop 三只压扁奶娃叠罗汉真汉堡菜单 图层选择 弹簧腰回顶器') && (
            <StudioStage
              componentName="PancakeStackMenu · PancakeLayerPicker · SlinkySpringBackToTop"
              zhTitle="三只压扁奶娃叠罗汉「真·汉堡菜单」· 图层切换台 · 螺旋弹簧腰回顶器"
              description="抛弃无聊的三条横线 ☰，用三只压成麻薯饼叠在一起的奶娃做汉堡导航键；踩扁螺旋弹簧腰弹射回页顶！"
              badge="3 Stack & Spring"
              badgeTone="3d"
              propsList={['items?: string[]']}
              code={`<NaiwaPancakeStackMenu />\n<NaiwaSlinkySpringBackToTop />`}
            >
              <div className="flex flex-wrap items-center justify-around gap-4 w-full">
                <NaiwaPancakeStackMenu />
                <NaiwaSlinkySpringBackToTop />
                <NaiwaPancakeLayerPicker />
              </div>
            </StudioStage>
          )}

          {show('acrobat-anatomy', 'NaiwaPaperDollStepper NaiwaPaperDollBreadcrumb NaiwaHandstandSortToggle NaiwaVLegsDivider NaiwaSpringAccordionList NaiwaTotemPoleBarChart NaiwaWheelbarrowTransfer 手拉手纸偶步骤条 倒立排序 叠罗汉柱状图 穿梭框') && (
            <StudioStage
              componentName="PaperDollStepper · HandstandSort · TotemBarChart · Transfer"
              zhTitle="手拉手人链步骤条与面包屑 · 翻跟头倒立排序键 · 踩脑门叠罗汉柱状图 · 人桥穿梭框"
              badge="7 Acrobat UIs"
              badgeTone="3d"
              span="wide"
              propsList={['steps?: string[]', 'bars?: {label,count}[]']}
              code={`<NaiwaPaperDollStepper />\n<NaiwaHandstandSortToggle />\n<NaiwaTotemPoleBarChart />`}
            >
              <div className="w-full space-y-5 flex flex-col items-center">
                <NaiwaPaperDollStepper />
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <NaiwaHandstandSortToggle />
                  <NaiwaSpringAccordionList />
                  <NaiwaPaperDollBreadcrumb />
                </div>
                <div className="flex flex-wrap items-center justify-center gap-6">
                  <NaiwaTotemPoleBarChart />
                  <NaiwaWheelbarrowTransfer />
                </div>
                <NaiwaVLegsDivider />
              </div>
            </StudioStage>
          )}

          {/* =================================================================
           * NEW SECTION F: TWIN BUTT-CHEEKS, MOUTH BUBBLE & POOT CLOUD (15)
           * =============================================================== */}
          {show('posterior-anatomy', 'NaiwaButtCheekSegmented NaiwaButtBongoPad 拍左屁股瓣右屁股瓣分段开关 双臀邦戈鼓') && (
            <StudioStage
              componentName="NaiwaButtCheekSegmented & NaiwaButtBongoPad"
              zhTitle="拍左臀瓣 / 拍右臀瓣分段切换器 & 双声道翘臀邦戈鼓"
              description="对称饱满的两瓣 3D 软胶金黄屁股天然就是二选一 Segmented Control —— 拍左臀切预览，拍右臀切源码！"
              badge="2 Twin-Cheek UIs"
              badgeTone="3d"
              propsList={['leftOption?: string', 'rightOption?: string']}
              code={`<NaiwaButtCheekSegmented leftOption="左臀：预览" rightOption="右臀：源码" />\n<NaiwaButtBongoPad />`}
            >
              <div className="flex flex-wrap items-center justify-around gap-4 w-full">
                <NaiwaButtCheekSegmented />
                <NaiwaButtBongoPad />
              </div>
            </StudioStage>
          )}

          {show('posterior-anatomy', 'NaiwaBlownBubbleChat NaiwaBubblePopConfirm NaiwaBlownBubbleTooltip 嘴里吹出大泡泡聊天气泡 一针戳破泡泡确认框') && (
            <StudioStage
              componentName="NaiwaBlownBubbleChat & BubblePopConfirm"
              zhTitle="嘴里直接吹出泡泡糖的一体式对话气泡 & 一针戳破泡泡确认框"
              description="对话框不是贴在头像旁边的矩形，而是奶娃嘟起嘴现场吹出来的 3D 乳白大泡泡；点确认一针戳破！"
              badge="3 Mouth-Bubble UIs"
              badgeTone="3d"
              propsList={['message?: string', 'question?: string']}
              code={`<NaiwaBlownBubbleChat message="整个气泡都是我嘴里吹出来的！" />\n<NaiwaBubblePopConfirm />`}
            >
              <div className="space-y-3 w-full flex flex-col items-center">
                <NaiwaBlownBubbleChat />
                <NaiwaBubblePopConfirm />
                <NaiwaBlownBubbleTooltip />
              </div>
            </StudioStage>
          )}

          {show('posterior-anatomy', 'NaiwaPootCloudToast NaiwaPootTagGenerator NaiwaExhaustRateLimiter 翘臀噗出香草屁云通知条 噗标签生成器 429尾气限流') && (
            <StudioStage
              componentName="NaiwaPootCloudToast · PootTagGenerator · ExhaustRateLimiter"
              zhTitle="翘起「×」屁股噗出香草屁云通知条 · 噗灵感标签器 · 429 尾气限流云"
              description="趴地回头邪魅一笑，翘起 × 屁股噗出一大团立体奶白祥云承载 Toast 通知与限流告警！"
              badge="3 Poot-Cloud UIs"
              badgeTone="3d"
              span="wide"
              propsList={['title?: string', 'detail?: string']}
              code={`<NaiwaPootCloudToast title="噗——构建完成！" />\n<NaiwaPootTagGenerator />`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full items-center justify-items-center">
                <NaiwaPootCloudToast />
                <div className="space-y-3 w-full flex flex-col items-center">
                  <NaiwaPootTagGenerator />
                  <NaiwaExhaustRateLimiter />
                </div>
              </div>
            </StudioStage>
          )}

          {show('posterior-anatomy', 'NaiwaCentipedeTrainCarousel NaiwaFatRollProgressStack NaiwaHipDropSubmitModal NaiwaButtPeekBackDrawer NaiwaConjoinedTwinDiff NaiwaBellyButtonRadioGroup NaiwaMoltMetamorphosisStage 肚皮火车轮播 七层肥肉塔 屁股盖章 墙缝揪屁股抽屉 双头互搏 破壳蜕皮') && (
            <StudioStage
              componentName="7 Posterior, Colony & Molt-Metamorphosis Controls"
              zhTitle="无头肚皮小火车轮播 · 七层游泳圈磁盘塔 · 泰山压顶臀印盖章 · 墙缝揪屁股抽屉 · 双头互搏评审 · 破壳蜕皮台"
              badge="7 Colony UIs"
              badgeTone="3d"
              span="wide"
              propsList={['slides?: string[]', 'usedGb?: number']}
              code={`<NaiwaMoltMetamorphosisStage />\n<NaiwaCentipedeTrainCarousel />\n<NaiwaHipDropSubmitModal />`}
            >
              <div className="w-full space-y-5 flex flex-col items-center">
                <NaiwaMoltMetamorphosisStage />
                <div className="flex flex-wrap items-center justify-around gap-5 w-full">
                  <NaiwaCentipedeTrainCarousel />
                  <NaiwaConjoinedTwinDiff />
                </div>
                <div className="flex flex-wrap items-end justify-around gap-5 w-full">
                  <NaiwaFatRollProgressStack />
                  <NaiwaHipDropSubmitModal />
                  <NaiwaButtPeekBackDrawer />
                </div>
                <NaiwaBellyButtonRadioGroup />
              </div>
            </StudioStage>
          )}

          {/* =================================================================
           * EXISTING 9 FUNCTIONAL UI DOMAINS (86 COMPONENTS, NOW UPGRADED!)
           * =============================================================== */}
          {show('buttons', 'NaiwaButtCloseButton 回头看肛门屁股关闭按钮 close X') && (
            <StudioStage
              componentName="NaiwaButtCloseButton"
              zhTitle="回头看「×」屁股关闭按钮"
              description="3D 软胶翘臀上的毛绒 × 即为关闭键，扭头 180° 盯住鼠标；按下触发独立软胶挤压回弹。"
              badge="3D Surreal"
              badgeTone="3d"
              propsList={['size?: "sm"|"md"|"lg"', 'onClose?: () => void', 'showTooltip?: boolean']}
              code={`<NaiwaButtCloseButton size="md" onClose={() => setClosed(true)} />`}
            >
              {buttDismissed ? (
                <div className="text-center space-y-3">
                  <div className="text-xs font-bold opacity-75">「噗！！」—— 已被戳屁股关掉</div>
                  <MoltButton size="sm" variant="primary" onClick={() => setButtDismissed(false)}>
                    重新召唤回来
                  </MoltButton>
                </div>
              ) : (
                <div className="relative w-full max-w-xs p-5 rounded-3xl bg-white border-2 border-[#ECCB74] shadow-md">
                  <div className="absolute -top-9 -right-3">
                    <NaiwaButtCloseButton size="md" onClose={() => setButtDismissed(true)} />
                  </div>
                  <div className="text-xs font-black pr-12">试着点右上角屁股上的 × 关掉我</div>
                  <p className="text-[11px] opacity-75 mt-1 pr-10">
                    全库所有 Modal 与 Drawer 在奶娃模式下均统一搭载该 3D 关闭键！
                  </p>
                </div>
              )}
            </StudioStage>
          )}

          {show('buttons', 'NaiwaPancakeButton 液压机压扁肉饼按钮 pancake button') && (
            <StudioStage
              componentName="NaiwaPancakeButton"
              zhTitle="趴地 ↔ 液压机压扁双帧肉饼按钮"
              description="锁定等比舞台预挂载双帧 3D 软胶精灵：按下瞬间原地压扁成麻薯肉饼，零高度跳变。"
              badge="3D Dual-Frame"
              badgeTone="3d"
              propsList={['onClick?: () => void', 'children: ReactNode']}
              code={`<NaiwaPancakeButton onClick={submit}>踩扁我提交表单</NaiwaPancakeButton>`}
            >
              <NaiwaPancakeButton>点按踩扁肉饼按钮</NaiwaPancakeButton>
            </StudioStage>
          )}

          {show('buttons', 'NaiwaAwoogaButton 眼珠弹出三寸望远镜预览按钮 inspect zoom') && (
            <StudioStage
              componentName="NaiwaAwoogaButton"
              zhTitle="眼珠弹出三寸望远镜预览键"
              badge="3D Surreal"
              badgeTone="3d"
              propsList={['label?: string', 'onClick?: () => void']}
              code={`<NaiwaAwoogaButton label="眼珠弹出三寸放大预览" />`}
            >
              <NaiwaAwoogaButton />
            </StudioStage>
          )}

          {show('buttons', 'NaiwaBellyButton 大肚肚奶白夹心挖煤爪主按钮') && (
            <StudioStage
              componentName="NaiwaBellyButton"
              zhTitle="奶白肚皮夹心 + 挖煤爪搭扣按钮"
              badge="Naiwa Core"
              propsList={['tone?: "gold"|"jade"|"blush"', 'size?: "sm"|"md"|"lg"']}
              code={`<NaiwaBellyButton tone="gold">大肚肚主按钮</NaiwaBellyButton>`}
            >
              <div className="flex flex-wrap items-center justify-center gap-3">
                <NaiwaBellyButton tone="gold">大肚肚主按钮</NaiwaBellyButton>
                <NaiwaBellyButton tone="jade">豆绿夹心</NaiwaBellyButton>
                <NaiwaBellyButton tone="blush" size="sm">腮红小号</NaiwaBellyButton>
              </div>
            </StudioStage>
          )}

          {show('buttons', 'NaiwaSplitButton NaiwaTogglePillButton NaiwaFloatingActionPill 双拼按钮 变脸切换 扒边悬浮按钮') && (
            <StudioStage
              componentName="SplitButton · TogglePill · FloatingPill"
              zhTitle="双拼挖煤爪按钮 · 3D 变脸切换键 · 扒边悬浮 FAB"
              badge="3 Buttons"
              propsList={['menuItems', 'active: boolean', 'label: string']}
              code={`<NaiwaSplitButton label="立即发布" menuItems={[...]} />\n<NaiwaTogglePillButton active={on} onToggle={setOn} />`}
            >
              <div className="flex flex-wrap items-center justify-center gap-3">
                <NaiwaSplitButton
                  label="立即发布"
                  menuItems={[
                    { id: 'hk', label: '香港节点 (11ms)', badge: '最快' },
                    { id: 'cf', label: 'Cloudflare Workers' },
                  ]}
                />
                <NaiwaTogglePillButton active={togglePill} onToggle={setTogglePill} />
                <NaiwaFloatingActionPill />
              </div>
            </StudioStage>
          )}

          {show('buttons', 'MoltButton MoltIconButton MoltButtonGroup MoltReactionButton 通用按钮 图标按钮 分段条 连击键') && (
            <StudioStage
              componentName="MoltButton · IconButton · ButtonGroup · Reaction"
              zhTitle="紧凑行高标准奶娃软胶按钮组与连击粒子键"
              badge="4 Primitives"
              propsList={['variant?: "primary"|"secondary"|"accent"|"danger"', 'withEyes?: boolean']}
              code={`<MoltButton variant="primary" withEyes>主按钮</MoltButton>`}
            >
              <div className="space-y-4 flex flex-col items-center">
                <div className="flex flex-wrap justify-center gap-2.5">
                  <MoltButton variant="primary" withEyes>Primary</MoltButton>
                  <MoltButton variant="secondary">Secondary</MoltButton>
                  <MoltButton variant="accent">Accent</MoltButton>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <MoltButtonGroup
                    items={[
                      { id: 'preview', label: '视图一', active: segMode === 'preview', onClick: () => setSegMode('preview') },
                      { id: 'code', label: '视图二', active: segMode === 'code', onClick: () => setSegMode('code') },
                    ]}
                  />
                  <MoltReactionButton />
                  <div className="flex gap-1.5">
                    <MoltIconButton variant="primary"><Sparkles className="w-4 h-4" /></MoltIconButton>
                    <MoltIconButton variant="secondary"><Bell className="w-4 h-4" /></MoltIconButton>
                    <MoltIconButton variant="danger"><Heart className="w-4 h-4" /></MoltIconButton>
                  </div>
                </div>
              </div>
            </StudioStage>
          )}

          {/* ==================== CAPSULES (8) ==================== */}
          {show('capsules', 'NaiwaMutantCapsules 双头连体胶囊 三眼畸变胶囊 扭屁股逃跑胶囊') && (
            <StudioStage
              componentName="NaiwaMutantCapsules"
              zhTitle="双头连体 · 三眼翻车 · 扭屁股逃跑胶囊组"
              badge="3D Surreal"
              badgeTone="3d"
              span="wide"
              propsList={['className?: string']}
              code={`<NaiwaMutantCapsules />`}
            >
              <NaiwaMutantCapsules />
            </StudioStage>
          )}

          {show('capsules', 'NaiwaButtSmashDelete 泰山压顶一屁股坐碎删除标签 chip delete') && (
            <StudioStage
              componentName="NaiwaButtSmashDelete"
              zhTitle="泰山压顶一屁股坐碎标签删除器"
              badge="3D Surreal"
              badgeTone="3d"
              propsList={['initialItems?: string[]']}
              code={`<NaiwaButtSmashDelete />`}
            >
              <NaiwaButtSmashDelete />
            </StudioStage>
          )}

          {show('capsules', 'NaiwaDynamicCapsule NaiwaFilterCapsules NaiwaStatusCapsule 灵动岛胶囊 筛选胶囊 五态情绪胶囊') && (
            <StudioStage
              componentName="DynamicCapsule · FilterCapsules · StatusCapsule"
              zhTitle="3D 头像灵动岛伸缩胶囊 · 多选筛选胶囊 · 五态情绪胶囊"
              badge="3 Capsules"
              propsList={['collapsedText', 'items', 'status']}
              code={`<NaiwaDynamicCapsule />\n<NaiwaFilterCapsules items={items} selectedIds={ids} onToggle={toggle} />`}
            >
              <div className="space-y-4 flex flex-col items-center w-full">
                <NaiwaDynamicCapsule />
                <NaiwaFilterCapsules
                  items={[
                    { id: 'belly', label: '奶白肚皮芯', count: 12 },
                    { id: 'paw', label: '挖煤小爪', count: 8 },
                    { id: 'jaw', label: '脱臼下拉', count: 4 },
                  ]}
                  selectedIds={filterIds}
                  onToggle={(id) =>
                    setFilterIds((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
                  }
                />
                <div className="flex flex-wrap justify-center gap-1.5">
                  <NaiwaStatusCapsule status="idle" label="待机" />
                  <NaiwaStatusCapsule status="thinking" label="推理中" />
                  <NaiwaStatusCapsule status="success" label="通过" />
                  <NaiwaStatusCapsule status="error" label="死循环" />
                </div>
              </div>
            </StudioStage>
          )}

          {show('capsules', 'MoltBadge MoltTagInput MoltKbd 徽章 标签输入器 3D键帽') && (
            <StudioStage
              componentName="MoltBadge · MoltTagInput · MoltKbd"
              zhTitle="奶油软胶徽章、肚皮标签输入槽与 3D 布丁键帽"
              badge="3 Primitives"
              propsList={['tone', 'tags: string[]']}
              code={`<MoltBadge tone="mint">duang~认证</MoltBadge>\n<MoltTagInput tags={tags} onTagsChange={setTags} />`}
            >
              <div className="w-full space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    <MoltBadge tone="default">蛋黄默认</MoltBadge>
                    <MoltBadge tone="mint">豆绿在线</MoltBadge>
                    <MoltBadge tone="hot">腮红高热</MoltBadge>
                  </div>
                  <span className="inline-flex items-center gap-1">
                    <MoltKbd>⌘</MoltKbd>
                    <MoltKbd>K</MoltKbd>
                  </span>
                </div>
                <MoltTagInput tags={coreTags} onTagsChange={setCoreTags} />
              </div>
            </StudioStage>
          )}

          {/* ==================== INPUTS (6) ==================== */}
          {show('inputs', 'NaiwaStretchMouthInput 双手硬扯嘴角塞字胶囊输入框 input') && (
            <StudioStage
              componentName="NaiwaStretchMouthInput"
              zhTitle="双手硬扯嘴角中空输入框"
              badge="3D Surreal"
              badgeTone="3d"
              canvasHeight="tall"
              propsList={['value: string', 'onChange: (v) => void']}
              code={`<NaiwaStretchMouthInput value={text} onChange={setText} />`}
            >
              <NaiwaStretchMouthInput value={mouthVal} onChange={setMouthVal} />
            </StudioStage>
          )}

          {show('inputs', 'NaiwaSearchCapsule NaiwaFoodDropzone 3D 歪头追字搜索胶囊 张嘴吞文件上传') && (
            <StudioStage
              componentName="NaiwaSearchCapsule & NaiwaFoodDropzone"
              zhTitle="3D 歪头追字搜索胶囊 & 张嘴吞文件投喂区"
              badge="2 Input UIs"
              badgeTone="3d"
              propsList={['value: string', 'onFilesChange']}
              code={`<NaiwaSearchCapsule value={q} onChange={setQ} />\n<NaiwaFoodDropzone />`}
            >
              <div className="w-full space-y-4">
                <NaiwaSearchCapsule value={eyeSearch} onChange={setEyeSearch} className="w-full" />
                <NaiwaFoodDropzone />
              </div>
            </StudioStage>
          )}

          {show('inputs', 'MoltInput MoltTextarea MoltOTPInput 3D腊肠奶娃单行框 3D生吞屏幕大肚皮多行框 四小只方肚皮验证码') && (
            <StudioStage
              componentName="MoltInput · MoltTextarea · MoltOTPInput"
              zhTitle="3D 横躺腊肠单行框 · 生吞 16:9 屏幕躯干多行框 · 四小只方肚皮验证码"
              description="零贴纸拼接！单行框是头尾相连的横躺腊肠奶娃，验证码是四只捧白肚皮排排站的奶娃，多行框直接把整块文本框吞进奶娃自己的身体里！"
              badge="100% Body-Built"
              badgeTone="3d"
              span="wide"
              canvasHeight="tall"
              propsList={['label?: string', 'maxCount?: number', 'length?: number']}
              code={`<MoltInput label="Agent 昵称" />\n<MoltOTPInput length={4} value={otp} onChange={setOtp} />\n<MoltTextarea label="系统提示词" maxCount={140} />`}
            >
              <div className="w-full max-w-3xl space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="flex-1 min-w-[260px]">
                    <MoltInput
                      label="Agent 昵称（横躺腊肠身体 · 戳右端 × 屁股清空）"
                      placeholder="输入奶娃代号..."
                      value={coreInput}
                      onChange={(e) => setCoreInput(e.target.value)}
                    />
                  </div>
                  <div>
                    <div className="text-xs font-black text-[#4A3510] mb-1 text-center">
                      四小只白肚皮验证码
                    </div>
                    <MoltOTPInput length={4} value={coreOtp} onChange={setCoreOtp} />
                  </div>
                </div>
                <MoltTextarea
                  label="系统提示词（一口吞下整块 16:9 画布的奶娃躯干框）"
                  maxCount={140}
                  value={coreMemo}
                  onChange={(e) => setCoreMemo(e.target.value)}
                />
              </div>
            </StudioStage>
          )}

          {/* ==================== SELECTS (7) ==================== */}
          {show('selects', 'NaiwaJawDropSelect 下巴脱臼深渊巨口下拉框 select dropdown') && (
            <StudioStage
              componentName="NaiwaJawDropSelect"
              zhTitle="下巴脱臼上下颚咬合下拉框"
              badge="3D Surreal"
              badgeTone="3d"
              canvasHeight="tall"
              propsList={['value: string', 'options: NaiwaJawOption[]']}
              code={`<NaiwaJawDropSelect value={val} onChange={setVal} options={options} />`}
            >
              <NaiwaJawDropSelect
                value={jawVal}
                onChange={setJawVal}
                options={[
                  { value: 'throat-1', label: '从嗓子眼掏出的第一颗胶囊', sub: '底部挖煤双手正托着脱臼下巴' },
                  { value: 'throat-2', label: '星野 AI 翻车野生原味基因', sub: '纯秃头零背刺' },
                  { value: 'throat-3', label: '死鱼眼瞳孔地震脑电波' },
                ]}
              />
            </StudioStage>
          )}

          {show('selects', 'NaiwaLongArmDropdown 两米细长面条手臂端菜单板 dropdown menu') && (
            <StudioStage
              componentName="NaiwaLongArmDropdown"
              zhTitle="两米细长面条手臂悬吊下拉菜单"
              badge="3D Surreal"
              badgeTone="3d"
              canvasHeight="tall"
              propsList={['buttonLabel?: string', 'items']}
              code={`<NaiwaLongArmDropdown items={items} />`}
            >
              <NaiwaLongArmDropdown
                items={[
                  { id: '1', label: '🕷️ 细长左臂抓取日志' },
                  { id: '2', label: '🦴 畸变关节对齐网格' },
                  { id: '3', label: '🍼 顺着网线爬去隔壁' },
                ]}
              />
            </StudioStage>
          )}

          {show('selects', 'NaiwaSelect NaiwaMultiSelect NaiwaCascaderDropdown MoltSelect MoltDropdownMenu 单选 多选 级联 下拉菜单') && (
            <StudioStage
              componentName="NaiwaSelect · MultiSelect · Cascader · MoltSelect · DropdownMenu"
              zhTitle="紧凑表单级：3D 张嘴单选 · 搜索多选 · 双栏级联 · 腊肠下拉框"
              badge="5 Dropdowns"
              span="wide"
              canvasHeight="tall"
              propsList={['value', 'values: string[]', 'categories']}
              code={`<NaiwaSelect value={v} onChange={setV} options={opts} />\n<MoltSelect value={v} onChange={setV} options={opts} />`}
            >
              <div className="w-full space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  <NaiwaSelect
                    label="张嘴单选胶囊下拉"
                    value={nwSel}
                    onChange={setNwSel}
                    options={[
                      { value: 'duang', label: '蛋黄软胶引擎', tag: '推荐' },
                      { value: 'scholar', label: '圆框眼镜推理态' },
                    ]}
                  />
                  <NaiwaMultiSelect
                    label="可搜索多选胶囊框"
                    values={nwMulti}
                    onChange={setNwMulti}
                    options={[
                      { value: 'capsule', label: '灵动胶囊' },
                      { value: 'dropdown', label: '张嘴下拉' },
                      { value: 'butt', label: '屁股关闭键' },
                    ]}
                  />
                  <NaiwaCascaderDropdown
                    label="双栏级联选择器"
                    value={nwCascade}
                    onChange={setNwCascade}
                    categories={[
                      {
                        id: 'naiwa',
                        label: '奶娃 3D 系',
                        children: [
                          { id: 'butt-close', label: '回头看 × 关闭键' },
                          { id: 'jaw-drop', label: '脱臼下巴下拉框' },
                        ],
                      },
                      {
                        id: 'y2k',
                        label: '千禧年系',
                        children: [{ id: 'aqua', label: 'Frutiger Aqua 胶囊' }],
                      },
                    ]}
                  />
                </div>
                <div className="flex flex-wrap items-end gap-4 pt-1">
                  <div className="w-64">
                    <MoltSelect
                      label="腊肠奶娃下拉框 (MoltSelect)"
                      value={coreSel}
                      onChange={setCoreSel}
                      options={[
                        { value: 'naiwa-3d', label: 'Naiwa 3D Clay', badge: '默认' },
                        { value: 'y2k-aqua', label: 'Y2K Aqua Gel' },
                      ]}
                    />
                  </div>
                  <MoltDropdownMenu
                    triggerLabel="更多挖煤爪动作"
                    items={[
                      { id: '1', label: '导出主题配置', shortcut: '⌘E', icon: <Download className="w-3.5 h-3.5" /> },
                      { id: '2', label: '系统偏好设置', shortcut: '⌘,', icon: <Settings className="w-3.5 h-3.5" /> },
                      { id: '3', label: '清空缓存', danger: true, icon: <Trash2 className="w-3.5 h-3.5" /> },
                    ]}
                  />
                </div>
              </div>
            </StudioStage>
          )}

          {/* ==================== CONTROLS (10) ==================== */}
          {show('controls', 'NaiwaLongNeckSlider 拉面条无限扯长脖子褶皱滑块 slider range') && (
            <StudioStage
              componentName="NaiwaLongNeckSlider"
              zhTitle="无头躯干锚定 + 9-Slice 无缝皮肤褶皱长脖子滑块"
              badge="3D 9-Slice"
              badgeTone="3d"
              span="wide"
              propsList={['value: number (0..100)', 'onChange: (n) => void']}
              code={`<NaiwaLongNeckSlider value={68} onChange={setLen} />`}
            >
              <NaiwaLongNeckSlider value={neckLen} onChange={setNeckLen} className="max-w-xl" />
            </StudioStage>
          )}

          {show('controls', 'NaiwaSplitLegsSwitch NaiwaStompCheckbox 一字马劈叉开关 大脚踩扁豆腐复选框') && (
            <StudioStage
              componentName="NaiwaSplitLegsSwitch & StompCheckbox"
              zhTitle="180° 一字马劈叉开关 & 挖煤大脚踩扁豆腐复选框"
              badge="2 Dual-Frame"
              badgeTone="3d"
              propsList={['checked: boolean', 'onCheckedChange']}
              code={`<NaiwaSplitLegsSwitch checked={on} onCheckedChange={setOn} />\n<NaiwaStompCheckbox checked={c} onCheckedChange={setC} label="..." />`}
            >
              <div className="space-y-3 flex flex-col items-center">
                <NaiwaSplitLegsSwitch checked={splitOn} onCheckedChange={setSplitOn} />
                <NaiwaStompCheckbox
                  checked={stomp1}
                  onCheckedChange={setStomp1}
                  label="一脚把方形豆腐奶娃踩扁打勾"
                />
              </div>
            </StudioStage>
          )}

          {show('controls', 'NaiwaOwlKnob NaiwaMultiChinStepper NaiwaStepperCapsule 360拧脖子旋钮 双下巴步进器') && (
            <StudioStage
              componentName="NaiwaOwlKnob & MultiChinStepper"
              zhTitle="360° 直接拖拽拧脖子圆旋钮 & 无限叠双下巴步进器"
              badge="3D Rotary & Stack"
              badgeTone="3d"
              propsList={['value: number', 'onChange: (n) => void']}
              code={`<NaiwaOwlKnob value={50} onChange={setVal} />\n<NaiwaMultiChinStepper value={3} onChange={setChins} />`}
            >
              <div className="flex flex-wrap items-center justify-around gap-3 w-full">
                <NaiwaOwlKnob value={owlVal} onChange={setOwlVal} />
                <div className="flex flex-col items-center gap-2">
                  <NaiwaMultiChinStepper value={chins} onChange={setChins} />
                  <NaiwaStepperCapsule value={stepQty} unit="颗奶豆" onChange={setStepQty} />
                </div>
              </div>
            </StudioStage>
          )}

          {show('controls', 'MoltSwitch MoltCheckbox MoltRadioGroup MoltSlider 紧凑3D奶娃头开关 复选框 单选组 圆头滚动滑块') && (
            <StudioStage
              componentName="MoltSwitch · Checkbox · RadioGroup · Slider"
              zhTitle="紧凑行高 3D 奶娃圆头开关、单复选垫与圆头滚动推子"
              badge="4 Form Controls"
              span="wide"
              propsList={['checked: boolean', 'value: number']}
              code={`<MoltSwitch checked={on} onCheckedChange={setOn} />\n<MoltSlider value={72} onChange={setVal} />`}
            >
              <div className="w-full max-w-2xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <MoltSwitch checked={coreSwitch} onCheckedChange={setCoreSwitch} label="3D 圆头表情开关" />
                  <MoltCheckbox checked={coreChk} onCheckedChange={setCoreChk} label="启用挖煤焦糖棕令牌" />
                </div>
                <MoltRadioGroup
                  value={coreRadio}
                  onChange={setCoreRadio}
                  options={[
                    { value: 'soft3d', label: '3D 蛋黄软胶材质' },
                    { value: 'y2k', label: '千禧年液态铬金属' },
                  ]}
                />
                <MoltSlider label="3D 圆头滚动滑块" value={coreSlider} onChange={setCoreSlider} />
              </div>
            </StudioStage>
          )}

          {/* ==================== NAVIGATION (10) ==================== */}
          {show('navigation', 'NaiwaFootKickPagination NaiwaBellyRollsAccordion NaiwaTongueScroll 大脚踢头分页 肥肚腩手风琴 长舌头圣旨') && (
            <StudioStage
              componentName="FootKickPagination · BellyRollsAccordion · TongueScroll"
              zhTitle="左右挖煤大脚踢头分页 · 三层肥肚腩手风琴 · 一米粉红长舌圣旨"
              badge="3D Surreal"
              badgeTone="3d"
              span="wide"
              propsList={['page: number', 'items']}
              code={`<NaiwaFootKickPagination page={2} totalPages={5} onPageChange={setPage} />`}
            >
              <div className="w-full space-y-5 flex flex-col items-center">
                <NaiwaFootKickPagination page={kickPage} totalPages={5} onPageChange={setKickPage} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full items-start">
                  <NaiwaBellyRollsAccordion
                    items={[
                      { id: 'r1', title: '第一层肥肚褶', secret: '藏着昨天偷吃剩下的奶油小蛋糕' },
                      { id: 'r2', title: '第二层游泳圈', secret: '藏着 178 个跨宇宙组件源码' },
                    ]}
                  />
                  <NaiwaTongueScroll />
                </div>
              </div>
            </StudioStage>
          )}

          {show('navigation', 'NaiwaBiteChainTabs MoltNavbar MoltTabs MoltBreadcrumb MoltStepper MoltAccordion MoltPagination 导航栏 面包屑 步骤条 分页') && (
            <StudioStage
              componentName="BiteChainTabs · Navbar · Tabs · Breadcrumb · Stepper · Accordion · Pagination"
              zhTitle="首尾追咬分段栏 & 应用级导航、步骤条、手风琴与分页全套"
              badge="7 Nav Components"
              span="wide"
              propsList={['brand', 'tabs', 'steps', 'page']}
              code={`<NaiwaBiteChainTabs tabs={tabs} activeId={active} onChange={setActive} />`}
            >
              <div className="w-full space-y-4">
                <MoltNavbar
                  brand="MoltStudio"
                  links={[
                    { id: 'docs', label: '178 组件库', active: navTab === 'docs', onClick: () => setNavTab('docs') },
                    { id: 'blocks', label: '6 套样板间', active: navTab === 'blocks', onClick: () => setNavTab('blocks') },
                  ]}
                  rightSlot={
                    <MoltButton size="sm" variant="primary">
                      <Plus className="w-3.5 h-3.5" />
                      <span>新建</span>
                    </MoltButton>
                  }
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <NaiwaBiteChainTabs
                    tabs={[
                      { id: 't1', label: '排头领队奶娃' },
                      { id: 't2', label: '被追尾二号' },
                      { id: 't3', label: '断后老三' },
                    ]}
                    activeId={biteTab}
                    onChange={setBiteTab}
                  />
                  <MoltTabs
                    tabs={[{ id: 'preview', label: '软胶胶囊一' }, { id: 'tokens', label: '软胶胶囊二' }]}
                    activeTab={coreTab}
                    onTabChange={setCoreTab}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <MoltBreadcrumb items={[{ label: 'Molt-UI' }, { label: '肉身体系' }, { label: 'v1.0 (178)' }]} />
                  <MoltPagination page={corePage} totalPages={5} onPageChange={setCorePage} />
                </div>
                <MoltStepper steps={['拉取源码', '装入 Skill', '蜕皮上线']} currentStep={coreStep} onStepClick={setCoreStep} />
                <MoltAccordion
                  items={[
                    { id: '1', title: '支持按单个组件混搭千禧年 Y2K 皮肤吗？', content: '支持！任意组件传入 skin="y2k" 或 skin="naiwa" 即可局部覆盖。' },
                  ]}
                />
              </div>
            </StudioStage>
          )}

          {/* ==================== OVERLAYS (9) ==================== */}
          {show('overlays', 'NaiwaCursedModal NaiwaNavelPopover MoltModal MoltDrawer MoltCommandPalette MoltTooltip MoltCard NaiwaPeeker NaiwaStampCard 弹窗 抽屉 肚脐气泡 通行证') && (
            <StudioStage
              componentName="CursedModal · NavelPopover · MoltModal · Drawer · Peeker · StampCard"
              zhTitle="3D 屁股关闭键模态窗、侧边抽屉、漩涡肚脐气泡、扒边彩蛋与 3D 视差通行证"
              badge="9 Overlays & Cards"
              span="wide"
              propsList={['open: boolean', 'onClose: () => void']}
              code={`<NaiwaCursedModal open={open} onClose={close}>...</NaiwaCursedModal>\n<NaiwaNavelPopover />`}
            >
              <div className="w-full space-y-5">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <NaiwaBellyButton size="sm" onClick={() => setCursedModal(true)}>3D 软胶弹窗</NaiwaBellyButton>
                  <MoltButton variant="primary" size="sm" onClick={() => setModalOpen(true)}>标准 Modal</MoltButton>
                  <MoltButton variant="secondary" size="sm" onClick={() => setDrawerOpen(true)}>拉开 Drawer</MoltButton>
                  <MoltButton variant="accent" size="sm" onClick={onOpenCommandPalette}>唤醒 ⌘K</MoltButton>
                  <MoltTooltip content="悬浮无裁切奶娃气泡提示！">
                    <MoltButton variant="secondary" size="sm">悬停 Tooltip</MoltButton>
                  </MoltTooltip>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center justify-items-center">
                  <NaiwaNavelPopover />
                  <NaiwaPeeker />
                  <NaiwaStampCard />
                </div>
              </div>
              <NaiwaCursedModal open={cursedModal} onClose={() => setCursedModal(false)}>
                <p>右上角挂着真实 3D 软胶渲染的回头看 × 屁股关闭键，按 ESC 或戳屁股即可关闭！</p>
              </NaiwaCursedModal>
              <MoltModal open={modalOpen} onClose={() => setModalOpen(false)} title="统一奶娃风格标准对话框">
                标准弹窗右上角同样配备 3D 回头看 × 屁股关闭键！
              </MoltModal>
              <MoltDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="侧边奶娃属性抽屉">
                <MoltAlert tone="info" title="右上角搭载小号 3D 屁股关闭键" />
              </MoltDrawer>
            </StudioStage>
          )}

          {/* ==================== FEEDBACK (9) ==================== */}
          {show('feedback', 'NaiwaOuroborosSpinner NaiwaHeadStuckToast NaiwaCentipedeProgress MoltAlert MoltProgress MoltSpinner MoltToast MoltEmptyState MoltSkeleton 咬屁股加载 倒栽葱 毛毛虫进度条') && (
            <StudioStage
              componentName="OuroborosSpinner · CentipedeProgress · HeadStuckToast · Alert · EmptyState"
              zhTitle="咬屁股加载环 · 越长越多腿毛毛虫进度条 · 倒栽葱插框通知 · 3D 语义提示全套"
              badge="9 Feedback UIs"
              span="wide"
              propsList={['segments?: number', 'value: number']}
              code={`<NaiwaOuroborosSpinner />\n<NaiwaCentipedeProgress />\n<NaiwaHeadStuckToast />`}
            >
              <div className="w-full space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center justify-items-center">
                  <NaiwaOuroborosSpinner size="md" />
                  <NaiwaHeadStuckToast className="w-full" />
                </div>
                <NaiwaCentipedeProgress />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
                  <div className="space-y-3">
                    <MoltAlert tone="success" title="178 个组件全量编译通过" description="58 张纯正秃头奶娃 3D 精灵全部零白边预热就绪。" />
                    <MoltProgress value={coreProg} />
                    <div className="flex items-center justify-between">
                      <MoltSpinner label="咬尾环同步中..." />
                      <div className="flex gap-1.5">
                        <MoltButton size="sm" variant="secondary" onClick={() => setCoreProg((p) => Math.max(10, p - 20))}>-20%</MoltButton>
                        <MoltButton size="sm" variant="primary" onClick={() => setCoreProg((p) => Math.min(100, p + 20))}>+20%</MoltButton>
                      </div>
                    </div>
                    <MoltToast title="点击抖动大肚肚提示卡" />
                  </div>
                  <div className="space-y-2.5">
                    <MoltEmptyState
                      title="肚肚里暂时没有待办"
                      action={<MoltButton size="sm" variant="primary"><Wand2 className="w-3.5 h-3.5" /><span>投喂任务</span></MoltButton>}
                    />
                    <MoltSkeleton className="h-5 w-full" />
                  </div>
                </div>
              </div>
            </StudioStage>
          )}

          {/* ==================== DATA & AI (16) ==================== */}
          {show('data-ai', 'NaiwaCompanion NaiwaBellyDrum NaiwaThoughtCloud NaiwaMoodSelector NaiwaLaughMeter NaiwaDanmaku NaiwaBellyCheck MoltChatBubble MoltAudioPlayer MoltStatCard MoltTable MoltAvatarGroup MoltEyes 桌宠 解压鼓 推理链 表格') && (
            <StudioStage
              componentName="Companion · BellyDrum · ThoughtCloud · ChatBubble · AudioPlayer · Table"
              zhTitle="四态桌宠 · 揉肚解压鼓 · 戴镜推理链 · 五态 3D 精神打卡 · 八音盒与数据表格"
              badge="16 Data & AI UIs"
              span="wide"
              propsList={['state', 'thoughts', 'columns', 'rows']}
              code={`<NaiwaCompanion />\n<NaiwaBellyDrum />\n<MoltTable columns={cols} rows={rows} />`}
            >
              <div className="w-full space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <NaiwaCompanion />
                  <NaiwaBellyDrum />
                </div>
                <NaiwaMoodSelector />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  <div className="lg:col-span-7 space-y-3">
                    <NaiwaThoughtCloud
                      durationSec={3.6}
                      thoughts={['废除普通矩形贴图框，将全部控件直接长进奶娃五官与肉身中...']}
                    />
                    <MoltChatBubble role="assistant" toolCall="MoltUI.expandAnatomy(total=178)">
                      已扩充至 178 个跨宇宙组件与 58 张纯正 3D 奶娃解剖精灵！
                    </MoltChatBubble>
                    <NaiwaDanmaku />
                  </div>
                  <div className="lg:col-span-5 space-y-3">
                    <MoltAudioPlayer />
                    <NaiwaLaughMeter />
                    <NaiwaBellyCheck />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                  <MoltStatCard label="全库组件规模" value="178 个" delta="2.07× 翻倍" trend="up" />
                  <MoltStatCard label="3D 肉身精灵贴图" value="58 张" delta="100% 纯秃头奶娃" trend="up" />
                  <div className="flex flex-col items-center gap-2">
                    <MoltAvatarGroup
                      items={[
                        { src: '/assets/naiwa-stare.png', fallback: 'N1' },
                        { src: '/assets/naiwa-scholar.png', fallback: 'N2' },
                        { src: '/assets/naiwa-chaos.png', fallback: 'N3' },
                        { src: '/assets/ui-mutant-threeeye.png', fallback: 'N4' },
                        { fallback: '+12' },
                      ]}
                      max={4}
                    />
                    <div className="flex items-center gap-2">
                      <MoltAvatar size="sm" status="online" />
                      <MoltEyes size="sm" />
                    </div>
                  </div>
                </div>
                <MoltTable
                  columns={[
                    { key: 'organ', header: '奶娃解剖部位' },
                    { key: 'count', header: '长出的组件数', render: (r) => <MoltBadge tone="mint">{String(r.count)}</MoltBadge> },
                    { key: 'examples', header: '代表性肉身组件' },
                  ]}
                  rows={[
                    { organ: '颅腔 / 八颗白牙 / 双鼻孔 / 腮帮', count: '16 个', examples: '双鼻孔插座 · 八度大白牙电子琴 · 掀天灵盖脑容量计 · 穿脑空洞' },
                    { organ: '无瞳双眼窝 / 瞳孔指针 / 眼皮', count: '15 个', examples: '斗鸡眼滑块 · 左眼时针右眼分针机械表 · 眼珠 2D 摇杆 · 老虎机眼' },
                    { organ: '吞屏躯干 / 袋鼠肚兜 / 剖腹拉链', count: '16 个', examples: '一口吞屏卡片 · 飞鼠摊平画布 · 袋鼠肚兜上传袋 · 胃袋纵向推子' },
                    { organ: '挖煤五指掌 / 麒麟臂 / 拔河 / 体操 / 双臀', count: '45 个', examples: '五指山轮盘 · 双娃拔河滑块 · O型圆环图 · 三层肉饼汉堡键 · 吹泡聊天 · 噗云通知' },
                  ]}
                />
              </div>
            </StudioStage>
          )}
        </div>
      </div>
    </div>
  );
}
