import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, SkipForward, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { MoltAvatar } from './molt-data';

/* ============================================================================
 * 1. MoltChatBubble — AI Coding Agent & IM Conversation Bubble
 * ========================================================================== */
export interface MoltChatBubbleProps {
  skin?: MoltSkin;
  role: 'user' | 'assistant';
  sender?: string;
  timestamp?: string;
  toolCall?: string;
  typing?: boolean;
  children?: React.ReactNode;
  className?: string;
}

export function MoltChatBubble({
  skin: skinOverride,
  role,
  sender,
  timestamp = '09:52',
  toolCall,
  typing = false,
  children,
  className,
}: MoltChatBubbleProps) {
  const skin = useMoltSkin(skinOverride);
  const isUser = role === 'user';

  if (skin === 'y2k') {
    return (
      <div className={cn('flex flex-col gap-1 font-mono text-xs', isUser ? 'items-end' : 'items-start', className)}>
        <div className="flex items-center gap-2 text-[10px] text-slate-400">
          <span className={cn('font-bold', isUser ? 'text-[#FF2A85]' : 'text-[#00F0FF]')}>
            &lt;{sender || (isUser ? 'ORLANDO_2K' : 'CYBER_AGENT.EXE')}&gt;
          </span>
          <span>[{timestamp}]</span>
        </div>
        {toolCall && (
          <div className="px-2.5 py-1 bg-[#0A192F] border border-[#CCFF00]/60 text-[#CCFF00] text-[10px]">
            ⚡ EXEC_TOOL :: {toolCall}
          </div>
        )}
        <div
          className={cn(
            'max-w-md px-4 py-2.5 border',
            isUser
              ? 'bg-gradient-to-r from-[#3A0CA3] to-[#7209B7] text-white border-[#FF2A85] shadow-[0_0_12px_rgba(255,42,133,0.3)]'
              : 'bg-[#081026] text-[#E2F1FF] border-[#00F0FF]/70 shadow-[0_0_12px_rgba(0,240,255,0.2)]'
          )}
        >
          {typing ? <span className="text-[#CCFF00] animate-pulse">RECEIVING_STREAM_███...</span> : children}
        </div>
      </div>
    );
  }

  if (skin === 'slop') {
    return (
      <div className={cn('flex gap-2.5', isUser ? 'flex-row-reverse' : 'flex-row', className)}>
        <MoltAvatar skin="slop" size="sm" fallback={isUser ? 'U' : 'AI'} />
        <div
          className={cn(
            'max-w-md px-4 py-2.5 rounded-2xl text-xs leading-relaxed',
            isUser ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-800'
          )}
        >
          {toolCall && <div className="text-[10px] opacity-70 mb-1 font-mono">Used tool: {toolCall}</div>}
          {typing ? 'Thinking...' : children}
        </div>
      </div>
    );
  }

  // Authentic Naiwa 3D Soft-Clay AI Agent Chat
  return (
    <div className={cn('flex items-end gap-2.5', isUser ? 'flex-row-reverse' : 'flex-row', className)}>
      <MoltAvatar
        skin="naiwa"
        size="sm"
        src={isUser ? undefined : '/assets/naiwa-stare.png?v=2'}
        fallback={isUser ? '我' : '奶'}
      />
      <div className={cn('flex flex-col gap-1 max-w-md', isUser ? 'items-end' : 'items-start')}>
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#8C6D3F] px-1">
          <span>{sender || (isUser ? 'Orlando' : '奶系 Agent')}</span>
          <span className="opacity-60">{timestamp}</span>
        </div>

        {toolCall && (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF2C2] border border-[#F0CE73] text-[11px] font-bold text-[#6E4B0E]">
            <Sparkles className="w-3 h-3 text-[#E08900]" />
            <span>{toolCall}</span>
          </div>
        )}

        <div
          className={cn(
            'px-4 py-3 text-xs sm:text-sm leading-relaxed',
            isUser
              ? 'rounded-[22px_22px_6px_22px] bg-gradient-to-b from-[#FFE57F] via-[#FFC928] to-[#FFB300] text-[#4A3208] font-bold shadow-[0_6px_16px_-4px_rgba(240,160,15,0.32),inset_0_1.5px_1px_rgba(255,255,255,0.8)]'
              : 'rounded-[22px_22px_22px_6px] bg-[#FFFDF8] text-[#4A3510] border border-[#EFD696] shadow-[0_6px_18px_-6px_rgba(200,145,25,0.16)]'
          )}
        >
          {typing ? (
            <span className="inline-flex items-center gap-1 font-bold text-[#8C6D3F]">
              <span>正在揉肚子思考</span>
              <span className="animate-bounce">.</span>
              <span className="animate-bounce [animation-delay:120ms]">.</span>
              <span className="animate-bounce [animation-delay:240ms]">.</span>
            </span>
          ) : (
            children
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. MoltAudioPlayer — Built-in WebAudio Chiptune / Pudding Music-Box Deck
 * ========================================================================== */
const NAIWA_TRACKS = [
  { title: '我的大肚肚真的很酷酷 (八音盒)', bpm: 132, notes: [523.25, 587.33, 659.25, 783.99, 659.25, 783.99, 880.0, 783.99] },
  { title: '午后奶昔与挖煤小手 (Marimba)', bpm: 116, notes: [440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0, 523.25] },
];

const Y2K_TRACKS = [
  { title: 'SANDSTORM_2000_TRANCE.MOD', bpm: 148, notes: [329.63, 329.63, 329.63, 440.0, 392.0, 493.88, 659.25, 587.33] },
  { title: 'FRUTIGER_AQUA_DREAM.XM', bpm: 138, notes: [261.63, 329.63, 392.0, 523.25, 659.25, 523.25, 392.0, 329.63] },
];

export function MoltAudioPlayer({
  skin: skinOverride,
  className,
}: {
  skin?: MoltSkin;
  className?: string;
}) {
  const skin = useMoltSkin(skinOverride);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const tracks = skin === 'y2k' ? Y2K_TRACKS : NAIWA_TRACKS;
  const track = tracks[trackIdx % tracks.length];

  useEffect(() => {
    if (!playing) return;

    const intervalMs = Math.round((60 / track.bpm / 2) * 1000);
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        const next = (prev + 1) % track.notes.length;
        if (!muted) {
          try {
            const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
            if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
            const ctx = audioCtxRef.current;
            if (ctx.state === 'suspended') ctx.resume();

            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = skin === 'y2k' ? 'sawtooth' : 'sine';
            osc.frequency.setValueAtTime(track.notes[next], ctx.currentTime);

            gain.gain.setValueAtTime(skin === 'y2k' ? 0.045 : 0.08, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.19);

            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.2);
          } catch {
            // AudioContext blocked or unsupported
          }
        }
        return next;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [playing, muted, track, skin]);

  const bars = Array.from({ length: 14 }, (_, i) => {
    if (!playing) return 22;
    return 24 + ((i * 37 + stepIdx * 29) % 76);
  });

  if (skin === 'y2k') {
    return (
      <div
        className={cn(
          'p-3.5 rounded-[2px] bg-[#070B1E] text-[#E2F1FF] border-2 border-t-white border-l-white border-r-[#334155] border-b-[#0F172A] shadow-[0_0_24px_rgba(0,240,255,0.25)] font-mono',
          className
        )}
      >
        <div className="flex items-center justify-between px-2 py-1 bg-gradient-to-r from-[#00F0FF] to-[#FF2A85] text-[10px] font-bold text-black mb-3">
          <span>💿 WINAMP_2000_SYNTH_DECK</span>
          <span>128KBPS // {track.bpm}BPM</span>
        </div>

        <div className="p-2.5 bg-[#03050E] border border-[#1D2D5C] mb-3">
          <div className="text-xs font-bold text-[#CCFF00] truncate">{track.title}</div>
          <div className="mt-2 h-9 flex items-end gap-1">
            {bars.map((h, idx) => (
              <span
                key={idx}
                style={{ height: `${h}%` }}
                className={cn(
                  'flex-1 transition-all duration-150',
                  h > 75 ? 'bg-[#FF2A85]' : h > 45 ? 'bg-[#CCFF00]' : 'bg-[#00F0FF]'
                )}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="px-3 py-1.5 bg-gradient-to-b from-white to-[#94A3B8] text-black text-xs font-bold border border-white inline-flex items-center gap-1 cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{playing ? 'PAUSE' : 'PLAY SYNTH'}</span>
            </button>
            <button
              type="button"
              onClick={() => setTrackIdx((i) => i + 1)}
              className="p-1.5 bg-[#121B3A] text-[#00F0FF] border border-[#00F0FF]/50 cursor-pointer"
              title="Next Track"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="p-1.5 text-xs text-slate-300 hover:text-white cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4 text-[#FF2A85]" /> : <Volume2 className="w-4 h-4 text-[#CCFF00]" />}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'p-5 transition-all',
        skin === 'naiwa' &&
          'rounded-[28px] bg-gradient-to-b from-[#FFFDF8] to-[#FFF4D2] text-[#4A3510] border border-[#F0D388] shadow-[0_14px_30px_-8px_rgba(220,155,25,0.22),inset_0_2px_0_#FFF]',
        skin === 'slop' && 'rounded-xl bg-white text-slate-900 border border-slate-200 shadow-sm',
        className
      )}
    >
      <div className="flex items-center gap-3.5">
        <img
          src={playing ? '/assets/naiwa-chaos.png?v=2' : '/assets/naiwa-stare.png?v=2'}
          alt="Music Mascot"
          className={cn('w-14 h-14 object-contain shrink-0', playing && 'animate-molt-wiggle')}
        />
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-bold opacity-65">
            {skin === 'slop' ? 'Audio Preview' : '🍼 软肚八音盒（内置真实合成器音效）'}
          </div>
          <div className="text-sm font-black truncate mt-0.5">{track.title}</div>
          <div className="mt-2 h-6 flex items-end gap-1">
            {bars.map((h, idx) => (
              <span
                key={idx}
                style={{ height: `${h}%` }}
                className={cn(
                  'flex-1 rounded-full transition-all duration-150',
                  skin === 'naiwa'
                    ? playing
                      ? 'bg-gradient-to-t from-[#FFA000] to-[#FFE066]'
                      : 'bg-[#EAD39C]'
                    : 'bg-indigo-500'
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className={cn(
              'inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold cursor-pointer transition-all',
              skin === 'naiwa' &&
                'rounded-full bg-gradient-to-b from-[#FFE57F] via-[#FFC928] to-[#FFA800] text-[#4A3208] shadow-[0_3px_0_0_#E08900] active:translate-y-0.5',
              skin === 'slop' && 'rounded-lg bg-indigo-600 text-white'
            )}
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? '暂停演奏' : '播放八音盒'}</span>
          </button>
          <button
            type="button"
            onClick={() => setTrackIdx((i) => i + 1)}
            className={cn(
              'p-2 cursor-pointer',
              skin === 'naiwa' ? 'rounded-full bg-white border border-[#EAD096] text-[#5C4014]' : 'rounded-lg bg-slate-100'
            )}
            title="切歌"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          className="p-2 opacity-70 hover:opacity-100 cursor-pointer"
          title={muted ? '取消静音' : '静音'}
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
