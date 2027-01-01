import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { type MoltSkin, useMoltSkin } from './theme';

export interface MoltEyesProps {
  skin?: MoltSkin;
  size?: 'sm' | 'md' | 'lg';
  mood?: 'stare' | 'chaos' | 'unimpressed';
  showMouth?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { head: 'px-2 py-1', eye: 'w-4 h-4', pupil: 'w-2 h-2', gap: 'gap-2', maxOffset: 2.2 },
  md: { head: 'px-3.5 py-2', eye: 'w-7 h-7', pupil: 'w-3.5 h-3.5', gap: 'gap-3.5', maxOffset: 4.2 },
  lg: { head: 'px-5 py-3', eye: 'w-11 h-11', pupil: 'w-5 h-5', gap: 'gap-5', maxOffset: 6.5 },
};

export function MoltEyes({
  skin: skinOverride,
  size = 'md',
  mood = 'stare',
  showMouth = false,
  className,
}: MoltEyesProps) {
  const skin = useMoltSkin(skinOverride);
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [blinking, setBlinking] = useState(false);
  const [laughing, setLaughing] = useState(false);
  const cfg = SIZE_MAP[size];

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const factor = Math.min(dist / 100, 1) * cfg.maxOffset;
      setOffset({
        x: (dx / dist) * factor,
        y: (dy / dist) * factor,
      });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [cfg.maxOffset]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (Math.random() > 0.45) {
        setBlinking(true);
        setTimeout(() => setBlinking(false), 150);
      }
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  if (skin === 'slop') {
    return (
      <div className={cn('inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium', className)}>
        <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
        <span>AI Assistant Active</span>
      </div>
    );
  }

  if (skin === 'y2k') {
    return (
      <div
        ref={containerRef}
        onClick={() => {
          setLaughing(true);
          setTimeout(() => setLaughing(false), 600);
        }}
        className={cn('inline-flex flex-col items-center select-none cursor-crosshair', className)}
        title="CYBER OPTIC TRACKER // CLICK TO PING"
      >
        <div className={cn('inline-flex items-center', cfg.gap)}>
          {[0, 1].map((idx) => (
            <div
              key={idx}
              className={cn(
                'relative rounded-full border-2 border-[#00F0FF] bg-[#060919] flex items-center justify-center overflow-hidden shadow-[0_0_12px_rgba(0,240,255,0.65),inset_0_0_8px_rgba(255,42,133,0.5)]',
                cfg.eye
              )}
            >
              <div className="absolute inset-x-0 top-1/2 h-[1px] bg-[#00F0FF]/30" />
              <div className="absolute inset-y-0 left-1/2 w-[1px] bg-[#00F0FF]/30" />
              <div
                style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
                className={cn(
                  'rounded-full border border-[#FF2A85] bg-gradient-to-br from-[#00F0FF] to-[#FF2A85] flex items-center justify-center transition-transform duration-75',
                  cfg.pupil,
                  laughing && 'scale-150'
                )}
              >
                <span className="w-1 h-1 rounded-full bg-white" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Authentic 3D Soft-Clay Naiwa Head Pill:
  // Warm golden 3D capsule, flush sage-green-rimmed eyes (squinting into ^ ^ arcs when belly-laughing!), zero black borders
  const isLaughing = mood === 'chaos' || laughing;

  return (
    <div
      ref={containerRef}
      onClick={() => {
        setLaughing(true);
        setTimeout(() => setLaughing(false), 1200);
      }}
      className={cn(
        'inline-flex flex-col items-center justify-center select-none cursor-pointer rounded-full',
        'bg-gradient-to-b from-[#FFE37A] via-[#FFC933] to-[#F5A800]',
        'shadow-[inset_0_2px_3px_rgba(255,255,255,0.8),inset_0_-3px_5px_rgba(180,105,0,0.28),0_4px_10px_rgba(235,155,0,0.25)]',
        cfg.head,
        isLaughing && 'animate-molt-wiggle',
        className
      )}
      title="戳一下触发捧腹狂笑 (^▽^)"
    >
      <div className={cn('inline-flex items-center', cfg.gap)}>
        {[0, 1].map((idx) =>
          isLaughing ? (
            /* Iconic squinted happy crescent eyes (^ ^) during belly-laugh */
            <div
              key={idx}
              className={cn('flex items-center justify-center', cfg.eye)}
            >
              <span className="block w-full h-[55%] rounded-t-full border-t-[3px] border-[#4A3510]" />
            </div>
          ) : (
            /* Authentic sage-jade iris ring + deep warm charcoal pupil, soft 3D socket, NO black comic outline */
            <div
              key={idx}
              className={cn(
                'relative rounded-full bg-gradient-to-b from-[#B4D8A4] to-[#7CB368] flex items-center justify-center overflow-hidden',
                'shadow-[inset_0_1px_3px_rgba(45,85,40,0.45),0_1px_2px_rgba(255,255,255,0.65)] transition-transform duration-150',
                cfg.eye,
                blinking && 'scale-y-[0.12]'
              )}
            >
              {mood === 'unimpressed' && (
                <div className="absolute inset-x-0 top-0 h-[38%] bg-[#FFC933] border-b border-[#B87D14]/40 z-20" />
              )}
              <div
                style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
                className={cn(
                  'relative rounded-full bg-gradient-to-b from-[#3A2E25] to-[#1F1712] transition-transform duration-75',
                  cfg.pupil
                )}
              >
                <span className="absolute top-[16%] left-[20%] w-[32%] h-[32%] rounded-full bg-white/95" />
              </div>
            </div>
          )
        )}
      </div>

      {showMouth && (
        <div className="mt-1.5 flex items-center justify-center">
          {isLaughing ? (
            /* Iconic wide-open belly-laugh mouth with white upper teeth row */
            <div className="w-7 h-4 rounded-b-xl rounded-t-sm bg-[#4A1C17] overflow-hidden flex flex-col justify-between items-center shadow-inner">
              <div className="w-5 h-1 bg-white rounded-b-sm" />
              <div className="w-4 h-1.5 bg-[#E06D6D] rounded-t-full" />
            </div>
          ) : (
            /* Subtle thin warm-brown deadpan line mouth */
            <div className="w-5 h-[2px] bg-[#6E4F1D]/85 rounded-full" />
          )}
        </div>
      )}
    </div>
  );
}
