import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, SkipForward, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';
import { MoltAvatar } from './molt-data';
import { NaiwaBellyBoxFrame, NaiwaBodyButtonFrame } from './naiwa-frames';

/* ============================================================================
 * 1. MoltChatBubble — 100% 3D Blown-Bubble / Stretched Naiwa Belly Chat!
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

  // 100% 3D Body-Built Chat Bubbles:
  // Assistant literally blows the speech bubble from its own 3D mouth (ui-mouth-bubble.png),
  // User sends messages stretched between twin 3D coal-mining paws!
  if (!isUser) {
    return (
      <div className={cn('flex flex-col items-start gap-1 max-w-lg select-none', className)}>
        <div className="flex items-center gap-2 text-[11px] font-black text-[#6E5023] pl-3">
          <span>{sender || '吹泡奶娃 Agent'}</span>
          <span className="opacity-60">{timestamp}</span>
          {toolCall && (
            <NaiwaBodyButtonFrame variant="accent" size="xs">
              <Sparkles className="w-2.5 h-2.5" />
              <span>{toolCall}</span>
            </NaiwaBodyButtonFrame>
          )}
        </div>
        <div className="relative w-full max-w-md min-h-[120px] flex items-center">
          <img
            src="/assets/ui-mouth-bubble.png"
            alt=""
            aria-hidden="true"
            className="w-full h-auto block pointer-events-none drop-shadow-[0_10px_18px_rgba(115,76,18,0.22)]"
          />
          <div className="absolute left-[41%] right-[8%] top-[18%] bottom-[26%] flex items-center overflow-y-auto px-2 text-xs font-bold text-[#3D290C] leading-snug select-text">
            {typing ? '◉_o 正在吹出脑电波大泡泡...' : children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col items-end gap-1 ml-auto max-w-md select-none', className)}>
      <div className="flex items-center gap-1.5 text-[11px] font-black text-[#6E5023] pr-3">
        <span>{sender || 'Orlando'}</span>
        <span className="opacity-60">{timestamp}</span>
      </div>
      <div className="relative flex items-stretch drop-shadow-[0_8px_14px_rgba(115,76,18,0.22)]">
        <img
          src="/assets/ui-paw-cap-left.png"
          alt=""
          aria-hidden="true"
          className="w-14 h-auto object-fill shrink-0 block pointer-events-none z-10"
        />
        <div
          style={{
            backgroundImage: 'url(/assets/ui-paw-belly-mid.png)',
            backgroundSize: '100% 100%',
          }}
          className="flex-1 -mx-[2px] py-3.5 px-2 flex items-center text-xs font-black text-[#3D290C] leading-relaxed select-text"
        >
          {children}
        </div>
        <img
          src="/assets/ui-paw-cap-left.png"
          alt=""
          aria-hidden="true"
          className="w-14 h-auto object-fill shrink-0 block pointer-events-none scale-x-[-1] z-10"
        />
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. MoltAudioPlayer — 100% 3D Swallowed-Torso Acoustic Belly Synth Deck!
 * ========================================================================== */
const NAIWA_TRACKS = [
  { title: '八颗大白牙与拍肚皮奏鸣曲 (Marimba)', bpm: 132, notes: [523.25, 587.33, 659.25, 783.99, 659.25, 783.99, 880.0, 783.99] },
  { title: '挖煤小手敲击陶土罐 (Clay Synth)', bpm: 116, notes: [440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0, 523.25] },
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
            const Ctx =
              window.AudioContext ||
              (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
            // ignore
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

  if (skin === 'naiwa') {
    return (
      <NaiwaBellyBoxFrame showHead showFeet className={className} bellyClassName="p-2.5 sm:p-3">
        <div className="flex items-center gap-3">
          <img
            src={playing ? '/assets/naiwa-chaos.png' : '/assets/naiwa-stare.png'}
            alt="Music Mascot"
            className={cn('w-12 h-12 object-contain shrink-0', playing && 'animate-molt-wiggle')}
          />
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-black text-[#7A5C32]">🎵 3D 奶娃肚腔共鸣箱（内置真实合成器）</div>
            <div className="text-xs sm:text-sm font-black text-[#3D290C] truncate mt-0.5">{track.title}</div>
            <div className="mt-2 h-5 flex items-end gap-1">
              {bars.map((h, idx) => (
                <span
                  key={idx}
                  style={{ height: `${h}%` }}
                  className={cn(
                    'flex-1 rounded-t transition-all duration-150',
                    playing ? 'bg-[#4E3922]' : 'bg-[#D9C7A3]'
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="bg-transparent border-0 p-0 cursor-pointer active:scale-95 transition-transform"
            >
              <NaiwaBodyButtonFrame variant={playing ? 'accent' : 'primary'} size="sm">
                {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{playing ? '暂停肚腔演奏' : '敲响肚腔合成器'}</span>
              </NaiwaBodyButtonFrame>
            </button>
            <button
              type="button"
              onClick={() => setTrackIdx((i) => i + 1)}
              className="bg-transparent border-0 p-0 cursor-pointer active:scale-95 transition-transform"
              title="切歌"
            >
              <NaiwaBodyButtonFrame variant="secondary" size="sm">
                <SkipForward className="w-3.5 h-3.5" />
              </NaiwaBodyButtonFrame>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="p-2 text-[#4E3922] hover:opacity-100 opacity-75 cursor-pointer"
            title={muted ? '取消静音' : '静音'}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </NaiwaBellyBoxFrame>
    );
  }

  return (
    <div className={cn('p-5 rounded-xl bg-white text-slate-900 border border-slate-200 shadow-sm', className)}>
      <div className="text-sm font-semibold truncate">{track.title}</div>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-indigo-600 text-white cursor-pointer"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{playing ? 'Pause' : 'Play'}</span>
        </button>
      </div>
    </div>
  );
}
