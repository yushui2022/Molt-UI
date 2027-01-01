import type { MoltSkin } from './theme';

export type MoltSfxKind =
  | 'duang'
  | 'laugh'
  | 'chomp'
  | 'poot'
  | 'jaw'
  | 'splat'
  | 'spit'
  | 'split'
  | 'stomp'
  | 'chin'
  | 'twist'
  | 'smash'
  | 'boing'
  | 'pop';

let sharedCtx: AudioContext | null = null;
let lastPlayMs = 0;

function getAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!sharedCtx || sharedCtx.state === 'closed') {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      sharedCtx = new Ctx();
    }
    if (sharedCtx.state === 'suspended') {
      sharedCtx.resume().catch(() => {});
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

/**
 * Shared zero-jank singleton WebAudio foley synthesizer.
 * Reuses one hardware AudioContext across the entire app and throttles rapid triggers.
 */
export function playMoltSfx(kind: MoltSfxKind, skin: MoltSkin = 'naiwa') {
  const nowPerf = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (nowPerf - lastPlayMs < 36) return;
  lastPlayMs = nowPerf;

  const ctx = getAudioCtx();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const now = ctx.currentTime;

    switch (kind) {
      case 'duang': {
        osc.type = skin === 'y2k' ? 'square' : 'sine';
        osc.frequency.setValueAtTime(195, now);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.085);
        osc.frequency.exponentialRampToValueAtTime(235, now + 0.21);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
        osc.start(now);
        osc.stop(now + 0.24);
        break;
      }
      case 'laugh': {
        osc.type = skin === 'y2k' ? 'sawtooth' : 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.setValueAtTime(660, now + 0.065);
        osc.frequency.setValueAtTime(784, now + 0.13);
        gain.gain.setValueAtTime(0.085, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.23);
        break;
      }
      case 'chomp':
      case 'jaw': {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(390, now);
        osc.frequency.exponentialRampToValueAtTime(135, now + 0.16);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
        break;
      }
      case 'poot': {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(175, now);
        osc.frequency.exponentialRampToValueAtTime(68, now + 0.18);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
        break;
      }
      case 'splat': {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(95, now + 0.11);
        osc.frequency.exponentialRampToValueAtTime(355, now + 0.21);
        gain.gain.setValueAtTime(0.13, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
        osc.start(now);
        osc.stop(now + 0.24);
        break;
      }
      case 'spit': {
        osc.type = 'square';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(180, now + 0.1);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        osc.start(now);
        osc.stop(now + 0.12);
        break;
      }
      case 'stomp':
      case 'smash': {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(165, now);
        osc.frequency.exponentialRampToValueAtTime(48, now + 0.15);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
        osc.start(now);
        osc.stop(now + 0.18);
        break;
      }
      case 'chin':
      case 'pop': {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(260, now);
        osc.frequency.exponentialRampToValueAtTime(460, now + 0.1);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.13);
        break;
      }
      case 'twist': {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(500, now + 0.065);
        gain.gain.setValueAtTime(0.055, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
        osc.start(now);
        osc.stop(now + 0.08);
        break;
      }
      case 'split':
      case 'boing':
      default: {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(215, now);
        osc.frequency.exponentialRampToValueAtTime(610, now + 0.14);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
        osc.start(now);
        osc.stop(now + 0.2);
        break;
      }
    }
  } catch {
    // Ignore autoplay/AudioContext restrictions
  }
}

const NAIWA_SPRITE_URLS = [
  '/assets/naiwa-stare.png',
  '/assets/naiwa-chaos.png',
  '/assets/naiwa-crawl.png',
  '/assets/naiwa-scholar.png',
  '/assets/naiwa-peek.png',
  '/assets/ui-butt-close.png',
  '/assets/ui-pancake-idle.png',
  '/assets/ui-pancake-splat.png',
  '/assets/ui-mouth-input.png',
  '/assets/ui-jaw-top.png',
  '/assets/ui-jaw-bottom.png',
  '/assets/ui-split-switch.png',
  '/assets/ui-mutant-twohead.png',
  '/assets/ui-mutant-threeeye.png',
  '/assets/ui-neck-head.png',
  '/assets/ui-longarm-frame.png',
  '/assets/ui-ouroboros-spinner.png',
  '/assets/ui-tofu-cube.png',
  '/assets/ui-tofu-stomped.png',
  '/assets/ui-headstuck-legs.png',
  '/assets/ui-hip-drop.png',
  '/assets/ui-navel-portal.png',
  '/assets/ui-chin-roll.png',
  '/assets/ui-tongue-head.png',
  '/assets/ui-knob-head.png',
  '/assets/ui-awooga-eyes.png',
  '/assets/ui-foot-kick.png',
  '/assets/ui-centipede-seg.png',
  '/assets/ui-otp-naiwa.png',
  '/assets/ui-frame-top-head.png',
  '/assets/ui-frame-foot.png',
  '/assets/ui-input-cap-left.png',
  '/assets/ui-input-body-tile.png',
  '/assets/ui-input-cap-right.png',
  '/assets/ui-swallowed-screen.png',
  '/assets/ui-kangaroo-pouch.png',
  '/assets/ui-zipper-belly.png',
  '/assets/ui-nostril-outlet.png',
  '/assets/ui-piano-teeth.png',
  '/assets/ui-open-skull.png',
  '/assets/ui-blank-eyeballs.png',
  '/assets/ui-puffed-cheeks.png',
  '/assets/ui-cheek-pinch.png',
  '/assets/ui-five-finger-palm.png',
  '/assets/ui-bicep-flex.png',
  '/assets/ui-tug-of-war.png',
  '/assets/ui-twin-butt-cheeks.png',
  '/assets/ui-vertical-belly.png',
  '/assets/ui-handstand-v.png',
  '/assets/ui-donut-ring-body.png',
  '/assets/ui-backbend-arch.png',
  '/assets/ui-pancake-stack.png',
  '/assets/ui-spring-torso.png',
  '/assets/ui-paper-doll-link.png',
  '/assets/ui-flying-squirrel-rug.png',
  '/assets/ui-mouth-bubble.png',
  '/assets/ui-butt-puff-cloud.png',
  '/assets/ui-head-tunnel.png',
  '/assets/ui-btn-head-left.png',
  '/assets/ui-btn-belly-mid.png',
  '/assets/ui-btn-butt-right.png',
  '/assets/ui-btn-sage-left.png',
  '/assets/ui-btn-sage-mid.png',
  '/assets/ui-btn-sage-right.png',
  '/assets/ui-btn-overheat-left.png',
  '/assets/ui-btn-overheat-mid.png',
  '/assets/ui-btn-overheat-right.png',
  '/assets/ui-paw-cap-left.png',
  '/assets/ui-paw-belly-mid.png',
  '/assets/ui-card-torso-top.png',
  '/assets/ui-card-torso-mid.png',
  '/assets/ui-card-torso-bottom.png',
];

let preloaded = false;

/**
 * Warms browser image cache in idle time so dual-frame buttons/switches/checkboxes
 * swap states at 60fps with zero first-click blank flash.
 */
export function preloadNaiwaSprites() {
  if (preloaded || typeof window === 'undefined') return;
  preloaded = true;
  const run = () => {
    for (const url of NAIWA_SPRITE_URLS) {
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
    }
  };
  if ('requestIdleCallback' in window) {
    (window as unknown as { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(run);
  } else {
    setTimeout(run, 120);
  }
}
