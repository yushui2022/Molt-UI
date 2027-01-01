import React, { useState } from 'react';
import { Bot, Code2, Eye, Globe, LayoutDashboard, Music4, Send, Sliders, Sparkles } from 'lucide-react';
import {
  type MoltSkin,
  useMolt,
  MoltAlert,
  MoltAudioPlayer,
  MoltBadge,
  MoltBreadcrumb,
  MoltButton,
  MoltCard,
  MoltChatBubble,
  MoltCodeBlock,
  MoltInput,
  MoltKbd,
  MoltNavbar,
  MoltProgress,
  MoltReactionButton,
  MoltStatCard,
  MoltTable,
  NaiwaBellyButton,
  NaiwaBellyPouchDropzone,
  NaiwaBellyRollsAccordion,
  NaiwaBellyZipperDisclosure,
  NaiwaBlownBubbleChat,
  NaiwaBodyButtonFrame,
  NaiwaButtBongoPad,
  NaiwaButtCheekSegmented,
  NaiwaButtCloseButton,
  NaiwaCentipedeProgress,
  NaiwaCrossEyedSlider,
  NaiwaDonutRingProgress,
  NaiwaEyeballClock,
  NaiwaFoodDropzone,
  NaiwaFootKickPagination,
  NaiwaJawDropSelect,
  NaiwaLongNeckSlider,
  NaiwaNostrilOutletSwitch,
  NaiwaOpenBrainMemoryMeter,
  NaiwaOwlKnob,
  NaiwaPancakeButton,
  NaiwaPootCloudToast,
  NaiwaSplitLegsSwitch,
  NaiwaStampCard,
  NaiwaStompCheckbox,
  NaiwaStretchMouthInput,
  NaiwaSwallowedCard,
  NaiwaTeethPianoSynth,
  NaiwaThoughtCloud,
  NaiwaTugOfWarSplitSlider,
} from '@/registry/molt';
import { cn } from '@/lib/utils';

const BLOCK_CODES: Record<string, string> = {
  'surreal-form': `import {
  NaiwaButtCloseButton,
  NaiwaStretchMouthInput,
  NaiwaJawDropSelect,
  NaiwaStompCheckbox,
  NaiwaOwlKnob,
  NaiwaSplitLegsSwitch,
  NaiwaPancakeButton,
} from '@/components/molt';

export function SurrealProfileSettings() {
  return (
    <div className="relative rounded-[32px] bg-[#FFFDF8] p-8 border border-[#ECCB74]">
      <NaiwaButtCloseButton className="absolute -top-8 -right-3" />
      <NaiwaStretchMouthInput value={name} onChange={setName} />
      <NaiwaJawDropSelect value={role} onChange={setRole} options={roles} />
      <NaiwaStompCheckbox checked={agreed} onCheckedChange={setAgreed} label="同意告别紫蓝塑料风" />
      <NaiwaPancakeButton>踩扁保存设置</NaiwaPancakeButton>
    </div>
  );
}`,
  'ai-chat': `import { MoltNavbar, NaiwaThoughtCloud, MoltChatBubble, NaiwaFoodDropzone, MoltCodeBlock } from '@/components/molt';`,
  dashboard: `import { MoltStatCard, NaiwaCentipedeProgress, MoltTable, NaiwaFootKickPagination } from '@/components/molt';`,
  creator: `import { NaiwaStampCard, MoltAudioPlayer, NaiwaBellyRollsAccordion, MoltReactionButton } from '@/components/molt';`,
  'anatomy-lab': `import { NaiwaNostrilOutletSwitch, NaiwaOpenBrainMemoryMeter, NaiwaCrossEyedSlider, NaiwaSwallowedCard, NaiwaBellyPouchDropzone, NaiwaTugOfWarSplitSlider } from '@/components/molt';`,
  'body-band': `import { NaiwaTeethPianoSynth, NaiwaButtBongoPad, NaiwaBlownBubbleChat, NaiwaPootCloudToast, MoltAudioPlayer } from '@/components/molt';`,
};

export function AppTemplates() {
  const { skin, setSkin } = useMolt();
  const [tpl, setTpl] = useState<'anatomy-lab' | 'body-band' | 'surreal-form' | 'ai-chat' | 'dashboard' | 'creator'>('anatomy-lab');
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');

  // Block 1: Surreal 3D Form states
  const [formClosed, setFormClosed] = useState(false);
  const [formSaved, setFormSaved] = useState(false);
  const [userName, setUserName] = useState('Orlando_Naiwa_CTO');
  const [userRole, setUserRole] = useState('architect');
  const [agreed, setAgreed] = useState(true);
  const [volume, setVolume] = useState(50);
  const [neckStretch, setNeckStretch] = useState(64);
  const [notifyOn, setNotifyOn] = useState(true);

  // Block 2: AI Chat states
  const [chatDraft, setChatDraft] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'user' as const,
      text: '帮我把这个 SaaS 设置页彻底改成抽象 3D 奶娃风，关闭键要用回头看屁股！',
      time: '11:52',
    },
    {
      role: 'assistant' as const,
      tool: 'molt_ui.mount_block("surreal-settings-v3")',
      text: '已搭载 3D 软胶精灵套件：右上角已换上回头看 × 屁股关闭键，输入框改为双手硬扯大嘴槽，下拉框已接入脱臼下巴模块！',
      time: '11:52',
    },
  ]);

  // Block 3: Dashboard states
  const [dashPage, setDashPage] = useState(2);

  const isNaiwa = skin === 'naiwa';
  const isY2K = skin === 'y2k';
  const isSlop = skin === 'slop';

  const sendChat = () => {
    if (!chatDraft.trim()) return;
    const txt = chatDraft.trim();
    setChatDraft('');
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: txt, time: '刚刚' },
      {
        role: 'assistant',
        tool: isY2K ? 'AQUA_SHADER_2000.EXEC()' : 'naiwa_3d_clay.render()',
        text: isY2K
          ? `ACK // "${txt}" COMPILED INTO LIQUID CHROME.`
          : `收到「${txt}」！已扶好圆框眼镜帮你热更新完毕，零紫蓝渐变残留！`,
        time: '刚刚',
      },
    ]);
  };

  const BLOCK_TABS = [
    { id: 'anatomy-lab' as const, label: '01 · 3D 奶娃五官与内脏解剖控制室', url: 'molt-ui.dev/blocks/anatomy-lab', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'body-band' as const, label: '02 · 大白牙电子琴 & 双臀邦戈乐队', url: 'molt-ui.dev/blocks/body-synth-band', icon: <Music4 className="w-3.5 h-3.5" /> },
    { id: 'surreal-form' as const, label: '03 · 3D 奶娃人体工学设置面板', url: 'molt-ui.dev/blocks/surreal-settings', icon: <Sliders className="w-3.5 h-3.5" /> },
    { id: 'ai-chat' as const, label: '04 · AI Coding Agent 工作台', url: 'molt-ui.dev/blocks/agent-studio', icon: <Bot className="w-3.5 h-3.5" /> },
    { id: 'dashboard' as const, label: '05 · 全球算力与毛毛虫监控台', url: 'molt-ui.dev/blocks/observatory', icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
    { id: 'creator' as const, label: '06 · 创作者通行证与合成器电台', url: 'molt-ui.dev/blocks/creator-radio', icon: <Music4 className="w-3.5 h-3.5" /> },
  ];

  const activeMeta = BLOCK_TABS.find((b) => b.id === tpl)!;

  return (
    <div className="space-y-6">
      {/* Block Selector Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {BLOCK_TABS.map((b) => {
            const on = tpl === b.id;
            if (isNaiwa) {
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setTpl(b.id);
                    setViewMode('preview');
                  }}
                  className={cn(
                    'bg-transparent border-0 p-0 cursor-pointer transition-transform focus:outline-none',
                    on ? '-translate-y-0.5 scale-[1.02]' : 'opacity-85 hover:opacity-100'
                  )}
                >
                  <NaiwaBodyButtonFrame variant={on ? 'primary' : 'secondary'} size="sm">
                    {b.icon}
                    <span>{b.label}</span>
                  </NaiwaBodyButtonFrame>
                </button>
              );
            }
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => {
                  setTpl(b.id);
                  setViewMode('preview');
                }}
                className={cn(
                  'inline-flex items-center gap-2 px-4 py-2 text-xs font-bold cursor-pointer transition-all',
                  isY2K &&
                    (on
                      ? 'rounded-[2px] bg-[#00F0FF] text-black font-mono shadow-[0_0_12px_#00F0FF]'
                      : 'rounded-[2px] bg-[#0B122C] border border-[#24366E] text-slate-300 font-mono'),
                  isSlop &&
                    (on
                      ? 'rounded-lg bg-indigo-600 text-white font-medium'
                      : 'rounded-lg bg-white border border-slate-200 text-slate-600 font-medium')
                )}
              >
                {b.icon}
                <span>{b.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* =====================================================================
       * FLAGSHIP BROWSER-CHROME SHOWCASE FRAME (Like ui.shadcn.com/blocks)
       * =================================================================== */}
      <div
        className={cn(
          'overflow-visible transition-all',
          isNaiwa &&
            'rounded-[30px] bg-[#FFFDF9] border border-[#E8CC88] shadow-[0_24px_60px_-15px_rgba(195,135,15,0.24)]',
          isY2K &&
            'rounded-[3px] bg-[#070B1E] border-2 border-[#00F0FF]/80 shadow-[0_0_40px_rgba(0,240,255,0.2)]',
          isSlop && 'rounded-2xl bg-white border border-slate-200 shadow-lg'
        )}
      >
        {/* Browser Chrome Top Toolbar */}
        <div
          className={cn(
            'flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b',
            isNaiwa && 'rounded-t-[29px] bg-[#FAF1D8] border-[#EAD298]',
            isY2K && 'rounded-t-[2px] bg-[#0D1533] border-[#1E2F66]',
            isSlop && 'rounded-t-[15px] bg-slate-100/80 border-slate-200'
          )}
        >
          {/* Traffic Lights + Fake URL Bar */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-3 h-3 rounded-full bg-[#FF6B6B]" />
              <span className="w-3 h-3 rounded-full bg-[#FFC928]" />
              <span className="w-3 h-3 rounded-full bg-[#4FB383]" />
            </div>
            <div
              className={cn(
                'hidden sm:inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono truncate',
                isNaiwa && 'rounded-full bg-white/85 text-[#7A5B2E] border border-[#E8CE90]',
                isY2K && 'rounded-[2px] bg-[#050814] text-[#00F0FF] border border-[#24366E]',
                isSlop && 'rounded-md bg-white text-slate-500 border border-slate-200'
              )}
            >
              <Globe className="w-3 h-3 opacity-60" />
              <span>https://{activeMeta.url}</span>
            </div>
          </div>

          {/* Quick Skin Toggle + Preview/Code Switcher right inside Browser Chrome */}
          <div className="flex items-center gap-2">
            <div className="hidden md:inline-flex items-center gap-1 text-[11px] font-bold">
              {(['naiwa', 'y2k', 'slop'] as MoltSkin[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSkin(s)}
                  className={cn(
                    'px-2 py-0.5 cursor-pointer transition-all',
                    skin === s
                      ? isY2K
                        ? 'bg-[#00F0FF] text-black font-mono rounded-[2px]'
                        : 'bg-[#4A3510] text-[#FFF8E3] rounded-full'
                      : 'opacity-55 hover:opacity-100'
                  )}
                >
                  {s === 'naiwa' ? '奶娃3D' : s === 'y2k' ? 'Y2K' : 'Slop'}
                </button>
              ))}
            </div>

            <div className="inline-flex p-0.5 rounded-full bg-black/5">
              <button
                type="button"
                onClick={() => setViewMode('preview')}
                className={cn(
                  'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer',
                  viewMode === 'preview' && 'bg-white text-slate-900 shadow-sm'
                )}
              >
                <Eye className="w-3 h-3" />
                <span>Preview</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('code')}
                className={cn(
                  'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer',
                  viewMode === 'code' && 'bg-white text-slate-900 shadow-sm'
                )}
              >
                <Code2 className="w-3 h-3" />
                <span>Code</span>
              </button>
            </div>
          </div>
        </div>

        {/* Browser Viewport Body */}
        {viewMode === 'code' ? (
          <div className="p-6">
            <MoltCodeBlock code={BLOCK_CODES[tpl]} filename={`${tpl}.tsx`} />
          </div>
        ) : (
          <div
            className={cn(
              'p-6 sm:p-10',
              isNaiwa && 'rounded-b-[29px] naiwa-ambient',
              isY2K && 'rounded-b-[2px] y2k-scanlines',
              isSlop && 'rounded-b-[15px] bg-slate-50'
            )}
          >
            {/* BLOCK 01: FULL BODY ANATOMY CONTROL ROOM */}
            {tpl === 'anatomy-lab' && (
              <div className="max-w-5xl mx-auto space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-5 items-center justify-items-center p-6 rounded-[32px] bg-[#FFFDF9]/90 border-2 border-[#ECCB74] shadow-md">
                  <NaiwaNostrilOutletSwitch label="主电源鼻孔插座" />
                  <NaiwaOpenBrainMemoryMeter label="上下文脑浆池" />
                  <NaiwaCrossEyedSlider />
                  <NaiwaEyeballClock />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7">
                    <NaiwaSwallowedCard title="一口吞下主控大屏的奶娃躯干容器" badge="178 组件就绪">
                      这里没有一块多余的矩形边框 —— 供电走双鼻孔、时钟看左右眼珠、内存看掀开的天灵盖、文件塞进袋鼠肚兜、算力比例靠两只奶娃死命拔河！
                    </NaiwaSwallowedCard>
                  </div>
                  <div className="lg:col-span-5 flex flex-wrap items-center justify-around gap-4 p-5 rounded-[32px] bg-[#FFFDF9]/90 border-2 border-[#ECCB74]">
                    <NaiwaDonutRingProgress label="肉身健康度" />
                    <NaiwaButtCheekSegmented leftOption="左臀：在线" rightOption="右臀：休眠" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center justify-items-center p-6 rounded-[32px] bg-[#FFFDF9]/90 border-2 border-[#ECCB74]">
                  <NaiwaBellyPouchDropzone />
                  <NaiwaBellyZipperDisclosure />
                  <NaiwaTugOfWarSplitSlider />
                </div>
              </div>
            )}

            {/* BLOCK 02: 8-TEETH PIANO & BUTT BONGO SYNTH BAND */}
            {tpl === 'body-band' && (
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center justify-items-center p-6 rounded-[32px] bg-[#FFFDF9]/90 border-2 border-[#ECCB74] shadow-md">
                  <NaiwaTeethPianoSynth />
                  <NaiwaButtBongoPad />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="space-y-4">
                    <NaiwaBlownBubbleChat
                      sender="主唱吹泡娃"
                      message="左边弹我的八颗大白牙主旋律，右边拍双瓣翘臀打邦戈鼓点！"
                    />
                    <NaiwaPootCloudToast
                      title="噗—— 舞台干冰烟雾效果已就绪！"
                      detail="零外部 MP3 · 100% WebAudio 实时合成"
                    />
                  </div>
                  <MoltAudioPlayer />
                </div>
              </div>
            )}

            {/* BLOCK 03: SURREAL 3D ERGONOMIC SETTINGS PANEL */}
            {tpl === 'surreal-form' && (
              <div className="max-w-3xl mx-auto pt-4">
                {formClosed ? (
                  <div className="p-12 text-center space-y-4 rounded-[32px] bg-white/80 border-2 border-dashed border-[#E5B84B]">
                    <p className="text-sm font-black">「噗！！」—— 整张设置面板被你戳屁股上的 × 关掉了！</p>
                    <NaiwaBellyButton onClick={() => setFormClosed(false)}>
                      重新打开奶娃设置面板
                    </NaiwaBellyButton>
                  </div>
                ) : (
                  <div
                    className={cn(
                      'relative p-6 sm:p-8 space-y-6',
                      isNaiwa &&
                        'rounded-[34px] bg-[#FFFDF9] border-2 border-[#ECCB74] shadow-[0_24px_50px_-12px_rgba(190,130,15,0.28)]',
                      isY2K && 'rounded-[2px] bg-[#0B1126] border-2 border-[#00F0FF]',
                      isSlop && 'rounded-2xl bg-white border border-slate-200 shadow'
                    )}
                  >
                    <div className="absolute -top-10 -right-3 z-30">
                      <NaiwaButtCloseButton size="md" onClose={() => setFormClosed(true)} />
                    </div>

                    <div className="border-b border-current/10 pb-4 pr-14">
                      <MoltBadge tone="default">SURREAL ERGONOMICS v3</MoltBadge>
                      <h3 className="text-xl font-black mt-2">奶娃人体工学账户偏好设置</h3>
                      <p className="text-xs opacity-70 mt-0.5">
                        表单里的每一个输入槽、下拉框、复选框、旋钮和关闭键均由真实 3D 软胶身体部位驱动。
                      </p>
                    </div>

                    <div className="relative z-20 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                      <div className="md:col-span-7 space-y-2">
                        <div className="text-xs font-black">1. 开发者代号（往被双手扯开的大嘴里塞字）：</div>
                        <NaiwaStretchMouthInput value={userName} onChange={setUserName} />
                      </div>
                      <div className="md:col-span-5">
                        <NaiwaJawDropSelect
                          label="2. 职业身份（点开脱臼下巴选择）："
                          value={userRole}
                          onChange={setUserRole}
                          options={[
                            { value: 'architect', label: '首席揉肚架构师', sub: '掌管 178 个跨宇宙组件' },
                            { value: 'browser', label: '指纹内核炼丹师', sub: 'Patched Chromium 159' },
                            { value: 'goose', label: '资深死鱼眼定力导师', sub: '精神状态遥遥领先' },
                          ]}
                        />
                      </div>
                    </div>

                    <div className="pt-1">
                      <NaiwaLongNeckSlider
                        value={neckStretch}
                        onChange={setNeckStretch}
                        label="3. 摸鱼脖子伸长探测距离（0%–100% 9-Slice 无缝拉伸）"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-2">
                      <div className="md:col-span-7 space-y-3">
                        <NaiwaStompCheckbox
                          checked={agreed}
                          onCheckedChange={setAgreed}
                          label="我承诺永不再写千篇一律的紫蓝渐变塑料网页"
                          description="点击召唤 3D 挖煤大脚把方形奶娃踩扁盖章"
                        />
                        <NaiwaSplitLegsSwitch
                          checked={notifyOn}
                          onCheckedChange={setNotifyOn}
                          label="有新 Star 时死鱼眼一字马劈叉提醒我"
                        />
                      </div>
                      <div className="md:col-span-5 flex justify-center">
                        <NaiwaOwlKnob
                          value={volume}
                          onChange={setVolume}
                          label="脑电波提示音拧头旋钮"
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-current/10 flex flex-wrap items-center justify-between gap-4">
                      {formSaved ? (
                        <span className="text-xs font-black text-[#2B8A57]">
                          ✅ 噗叽！配置已压扁写入本地！
                        </span>
                      ) : (
                        <span className="text-xs opacity-65">点击右侧趴地奶娃将配置压扁保存</span>
                      )}
                      <NaiwaPancakeButton onClick={() => setFormSaved(true)}>
                        踩扁保存配置
                      </NaiwaPancakeButton>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* BLOCK 02: AI CODING AGENT WORKSPACE */}
            {tpl === 'ai-chat' && (
              <div className="space-y-5">
                <MoltNavbar
                  brand={isY2K ? 'MOLT_AGENT_2000' : 'Molt Agent Studio'}
                  links={[
                    { id: 'chat', label: '当前会话', active: true },
                    { id: 'skills', label: '已挂载 Skills (3)' },
                  ]}
                  rightSlot={
                    <div className="flex items-center gap-1">
                      <MoltKbd>⌘</MoltKbd>
                      <MoltKbd>K</MoltKbd>
                    </div>
                  }
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 space-y-4">
                    <MoltCard title="Agent 实时推理与对话流">
                      <div className="space-y-4 mb-4">
                        <NaiwaThoughtCloud
                          durationSec={6.2}
                          thoughts={[
                            '扫描当前页面 CSS 令牌，定位所有 slate-200 与 indigo-500 塑料节点...',
                            '替换为 3D 软胶精灵贴图组件并校准交互热区...',
                          ]}
                        />
                        {messages.map((m, idx) => (
                          <MoltChatBubble key={idx} role={m.role} timestamp={m.time} toolCall={m.tool}>
                            {m.text}
                          </MoltChatBubble>
                        ))}
                      </div>
                      <div className="flex gap-2 pt-3 border-t border-current/10">
                        <MoltInput
                          placeholder="继续向 Agent 发送改版指令..."
                          value={chatDraft}
                          onChange={(e) => setChatDraft(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && sendChat()}
                        />
                        <MoltButton variant="primary" onClick={sendChat}>
                          <Send className="w-3.5 h-3.5" />
                          <span>发送</span>
                        </MoltButton>
                      </div>
                    </MoltCard>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <MoltCard title="投喂参考附件 & 产物代码">
                      <div className="space-y-4">
                        <NaiwaFoodDropzone />
                        <MoltCodeBlock
                          filename="App.tsx"
                          code={`<MoltProvider defaultSkin="naiwa">\n  <SurrealProfileSettings />\n</MoltProvider>`}
                        />
                      </div>
                    </MoltCard>
                  </div>
                </div>
              </div>
            )}

            {/* BLOCK 03: CLUSTER OBSERVATORY */}
            {tpl === 'dashboard' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <MoltBreadcrumb items={[{ label: 'Observatory' }, { label: 'HK-Core' }, { label: 'Telemetry' }]} />
                  <MoltBadge tone="mint">● 99.98% 集群健康</MoltBadge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <MoltStatCard label="日均 Token 吞吐" value="48.2M" delta="+31.4%" trend="up" />
                  <MoltStatCard label="首字响应 (TTFT)" value="142 ms" delta="-18.5%" trend="up" />
                  <MoltStatCard label="活跃换壳会话" value="3,840" delta="+128" trend="up" />
                </div>

                <MoltCard title="全球节点负载与多足毛毛虫水位">
                  <div className="space-y-5">
                    {isNaiwa ? (
                      <NaiwaCentipedeProgress segments={5} maxSegments={7} />
                    ) : (
                      <MoltProgress value={82} label="CLUSTER_BANDWIDTH_LOAD" />
                    )}
                    <MoltTable
                      columns={[
                        { key: 'region', header: '节点区域' },
                        { key: 'engine', header: '运行时内核' },
                        { key: 'status', header: '负载评价', render: (r) => <MoltBadge tone="mint">{String(r.status)}</MoltBadge> },
                        { key: 'ping', header: '延迟' },
                      ]}
                      rows={[
                        { region: '🇭🇰 Hong Kong Core-01', engine: 'Moltskin Chromium 159', status: '42% 舒适', ping: '11 ms' },
                        { region: '🇯🇵 Tokyo Edge-02', engine: 'EdgeHome Rust 2GB', status: '64% 活跃', ping: '36 ms' },
                        { region: '🇺🇸 US-West-04', engine: 'PocketRT Metal/ANE', status: '78% 稳定', ping: '132 ms' },
                      ]}
                    />
                    <div className="flex justify-center pt-2">
                      <NaiwaFootKickPagination page={dashPage} totalPages={5} onPageChange={setDashPage} />
                    </div>
                  </div>
                </MoltCard>
              </div>
            )}

            {/* BLOCK 04: CREATOR HUB & SYNTH RADIO */}
            {tpl === 'creator' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <NaiwaStampCard />
                  <MoltAudioPlayer />
                </div>
                <div className="lg:col-span-7 space-y-5">
                  <MoltCard title="肥肚腩折叠手帐 & 戳肚肚打气站">
                    <div className="space-y-5">
                      <NaiwaBellyRollsAccordion
                        items={[
                          { id: '1', title: '第一层：为什么做 Molt-UI？', secret: '让 AI 时代的前端重新拥有一眼难忘的荒诞生命力与亚文化审美。' },
                          { id: '2', title: '第二层：WebAudio 合成器说明', secret: '无需加载任何外部 MP3，纯靠浏览器振荡器实时合成八音盒与千禧电子乐。' },
                        ]}
                      />
                      <div className="flex items-center justify-between pt-3 border-t border-current/10">
                        <MoltAlert tone="success" title="MIT 开源免费商用" className="flex-1 mr-4" />
                        <MoltReactionButton label="戳肚打气" initialCount={1024} />
                      </div>
                    </div>
                  </MoltCard>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
