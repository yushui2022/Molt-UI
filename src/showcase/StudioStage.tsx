import React, { useState } from 'react';
import { Check, Code2, Copy, Eye, RotateCcw, Terminal } from 'lucide-react';
import { useMolt, MoltCodeBlock, NaiwaBodyButtonFrame } from '@/registry/molt';
import { cn } from '@/lib/utils';

export interface StudioStageProps {
  id?: string;
  componentName: string;
  zhTitle: string;
  description?: string;
  badge?: string;
  badgeTone?: '3d' | 'core' | 'y2k';
  propsList?: string[];
  code: string;
  span?: 'single' | 'wide';
  canvasHeight?: 'normal' | 'tall';
  children: React.ReactNode;
}

export function StudioStage({
  id,
  componentName,
  zhTitle,
  description,
  badge,
  badgeTone = 'core',
  propsList,
  code,
  span = 'single',
  canvasHeight = 'normal',
  children,
}: StudioStageProps) {
  const { skin } = useMolt();
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  const [copied, setCopied] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const isNaiwa = skin === 'naiwa';
  const isY2K = skin === 'y2k';
  const isSlop = skin === 'slop';
  const hasFooter = Boolean(propsList && propsList.length > 0);

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <article
      id={id}
      className={cn(
        // NO overflow-hidden here so floating dropdowns, popovers, and tooltips render unclipped!
        'group relative flex flex-col overflow-visible transition-shadow duration-200 hover:z-20 focus-within:z-30',
        span === 'wide' ? 'xl:col-span-2' : 'xl:col-span-1',
        isNaiwa &&
          'rounded-[24px] bg-[#FAF2DF] border-[4px] border-[#DF9E1E] shadow-[inset_0_2px_6px_rgba(125,82,14,0.15),0_10px_24px_-8px_rgba(115,76,18,0.22)] hover:border-[#C98810]',
        isY2K &&
          'rounded-[3px] bg-[#080D21] border border-[#1E2F66] shadow-[0_8px_28px_rgba(0,0,0,0.55)] hover:border-[#00F0FF]/70',
        isSlop &&
          'rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:border-slate-300'
      )}
    >
      {/* 1. STUDIO TOP HEADER TOOLBAR */}
      <div
        className={cn(
          'flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b',
          isNaiwa && 'rounded-t-[20px] bg-[#EFE3CA] border-[#D9C295]',
          isY2K && 'rounded-t-[2px] bg-[#0C1330] border-[#1D2D60]',
          isSlop && 'rounded-t-[15px] bg-slate-50/70 border-slate-200/80'
        )}
      >
        <div className="min-w-0 flex items-center gap-2 flex-wrap">
          <code
            className={cn(
              'text-xs sm:text-[13px] font-black tracking-tight font-mono',
              isNaiwa && 'text-[#4A3510]',
              isY2K && 'text-[#00F0FF]',
              isSlop && 'text-slate-900'
            )}
          >
            &lt;{componentName} /&gt;
          </code>
          <span
            className={cn(
              'text-xs font-bold truncate',
              isNaiwa && 'text-[#8C6D3F]',
              isY2K && 'text-slate-300 font-mono',
              isSlop && 'text-slate-500 font-medium'
            )}
          >
            {zhTitle}
          </span>
          {badge &&
            (isNaiwa ? (
              <NaiwaBodyButtonFrame
                variant={badgeTone === '3d' ? 'primary' : 'accent'}
                size="xs"
                className="shrink-0"
              >
                {badge}
              </NaiwaBodyButtonFrame>
            ) : (
              <span
                className={cn(
                  'px-2 py-0.5 text-[10px] font-black uppercase tracking-wider shrink-0',
                  isY2K &&
                    'rounded-[2px] bg-[#FF2A85]/20 text-[#FF9CEE] border border-[#FF2A85]/50 font-mono',
                  isSlop && 'rounded-full bg-indigo-50 text-indigo-600 font-semibold'
                )}
              >
                {badge}
              </span>
            ))}
        </div>

        {/* Right Controls: Preview / Code Segmented Toggle + Reset + Copy */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div
            className={cn(
              'inline-flex p-0.5',
              isNaiwa && 'rounded-lg bg-[#E4D4B5] border border-[#C9B082]',
              isY2K && 'rounded-[2px] bg-[#050816] border border-[#24366E]',
              isSlop && 'rounded-lg bg-slate-200/70'
            )}
          >
            <button
              type="button"
              onClick={() => setTab('preview')}
              className={cn(
                'inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold cursor-pointer transition-all whitespace-nowrap',
                isNaiwa &&
                  (tab === 'preview'
                    ? 'rounded-md bg-[#4E3922] text-[#FAF2DF] shadow-sm'
                    : 'rounded-md text-[#6E5023] hover:text-[#2E1F10]'),
                isY2K &&
                  (tab === 'preview'
                    ? 'rounded-[2px] bg-[#00F0FF] text-black font-mono'
                    : 'text-slate-400 hover:text-white font-mono'),
                isSlop &&
                  (tab === 'preview'
                    ? 'rounded-md bg-white text-slate-900 shadow-sm font-medium'
                    : 'text-slate-600 hover:text-slate-900 font-medium')
              )}
            >
              <Eye className="w-3 h-3" />
              <span>Preview</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('code')}
              className={cn(
                'inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold cursor-pointer transition-all whitespace-nowrap',
                isNaiwa &&
                  (tab === 'code'
                    ? 'rounded-md bg-[#4E3922] text-[#FAF2DF] shadow-sm'
                    : 'rounded-md text-[#6E5023] hover:text-[#2E1F10]'),
                isY2K &&
                  (tab === 'code'
                    ? 'rounded-[2px] bg-[#00F0FF] text-black font-mono'
                    : 'text-slate-400 hover:text-white font-mono'),
                isSlop &&
                  (tab === 'code'
                    ? 'rounded-md bg-white text-slate-900 shadow-sm font-medium'
                    : 'text-slate-600 hover:text-slate-900 font-medium')
              )}
            >
              <Code2 className="w-3 h-3" />
              <span>Code</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setResetKey((k) => k + 1)}
            title="重置组件交互状态"
            className={cn(
              'p-1.5 cursor-pointer transition-colors',
              isNaiwa && 'rounded-full text-[#8C6D3F] hover:bg-[#FFF0B8] hover:text-[#4A3510]',
              isY2K && 'rounded-[2px] text-slate-400 hover:text-[#00F0FF]',
              isSlop && 'rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700'
            )}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={copyCode}
            title="复制 JSX 代码"
            className={cn(
              'inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold cursor-pointer transition-colors whitespace-nowrap',
              isNaiwa && 'rounded-md bg-[#4E3922] text-[#FAF2DF] hover:bg-[#332414]',
              isY2K &&
                'rounded-[2px] bg-[#14204A] text-[#CCFF00] border border-[#00F0FF]/40 font-mono hover:bg-[#00F0FF] hover:text-black',
              isSlop &&
                'rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium'
            )}
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Optional concise description bar */}
      {description && (
        <div
          className={cn(
            'px-4 py-2 text-xs border-b',
            isNaiwa && 'bg-[#FFFDFB] border-[#F6EBD0] text-[#7A5B2E]',
            isY2K && 'bg-[#060A1B] border-[#16234D] text-slate-400 font-mono text-[11px]',
            isSlop && 'bg-white border-slate-100 text-slate-500'
          )}
        >
          {description}
        </div>
      )}

      {/* 2. CENTERED ARCHITECTURAL STUDIO PEDESTAL CANVAS */}
      {tab === 'preview' ? (
        <div
          key={resetKey}
          style={{
            backgroundImage: isY2K
              ? 'radial-gradient(rgba(0, 240, 255, 0.13) 1px, transparent 1px)'
              : isNaiwa
              ? 'radial-gradient(rgba(218, 170, 65, 0.22) 1px, transparent 1px)'
              : 'radial-gradient(rgba(148, 163, 184, 0.25) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
          className={cn(
            'relative flex-1 flex flex-col items-center justify-center p-6 sm:p-8 overflow-visible',
            canvasHeight === 'tall' ? 'min-h-[290px]' : 'min-h-[220px]',
            !hasFooter &&
              (isNaiwa ? 'rounded-b-[25px]' : isY2K ? 'rounded-b-[2px]' : 'rounded-b-[15px]'),
            isNaiwa && 'bg-[#FAF2DF]',
            isY2K && 'bg-[#060A1A]',
            isSlop && 'bg-slate-50/40'
          )}
        >
          {children}
        </div>
      ) : (
        <div className={cn('p-4 bg-[#1E160B]', !hasFooter && 'rounded-b-[25px]')}>
          <MoltCodeBlock code={code} filename={`${componentName}.tsx`} />
        </div>
      )}

      {/* 3. BOTTOM PROPS & API SPEC STRIP */}
      {hasFooter && (
        <div
          className={cn(
            'px-4 py-2 border-t flex flex-wrap items-center gap-1.5 text-[11px] font-mono',
            isNaiwa && 'rounded-b-[25px] bg-[#FCF5E3]/75 border-[#F2E4C1] text-[#856638]',
            isY2K && 'rounded-b-[2px] bg-[#050814] border-[#182654] text-[#64748B]',
            isSlop && 'rounded-b-[15px] bg-slate-50/80 border-slate-100 text-slate-500'
          )}
        >
          <Terminal className="w-3 h-3 shrink-0 opacity-60" />
          <span className="font-bold opacity-75 shrink-0">Props:</span>
          {propsList!.map((p, idx) => (
            <span
              key={idx}
              className={cn(
                'px-1.5 py-0.2 rounded whitespace-nowrap',
                isNaiwa && 'bg-white/85 text-[#5C4014] border border-[#EAD39C]/70',
                isY2K && 'bg-[#0D1533] text-[#00F0FF]/85',
                isSlop && 'bg-white text-slate-600 border border-slate-200'
              )}
            >
              {p}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
