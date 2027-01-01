---
name: molt-y2k
description: Design and build web interfaces in the Y2K Millennium Cyber 2000 & Frutiger Aqua aesthetic (千禧年液态金属与果冻高光风): deep cyber navy matrix grids, brushed chrome Win2000 bevels, translucent Aqua wet-gel pill buttons with top glass specular domes, collapsible metallic dialog headers, and 20-segment Winamp neon LED meters.
---

# Molt-UI: Y2K Millennium Chrome & Aqua Skin (`y2k`)

## Visual DNA & Palette

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--y2k-bg` | `#050816` | Deep matrix navy + CRT scanlines |
| `--y2k-window` | `#0C1024` | Dialog interior with `16px` cyan dot-matrix (`rgba(0,240,255,0.10)`) |
| `--y2k-cyan` | `#00F0FF` | Primary Aqua gel glow, terminal borders, active text |
| `--y2k-pink` | `#FF2A85` | Holographic magenta highlights, MSN alerts, close buttons |
| `--y2k-lime` | `#CCFF00` | Winamp LED active segments, terminal readouts, status dots |
| `--y2k-titlebar` | `linear-gradient(90deg, #00F0FF 0%, #6E2CF2 50%, #FF2A85 100%)` | Classic OS window header bar |

## Typography
- Display Headlines & Gel Buttons: `'Orbitron', sans-serif` (uppercase, wide tracking).
- Window Titlebars, Badges & Tickers: `'Silkscreen', 'JetBrains Mono', monospace`.

## Essential Component Idioms (Tailwind CSS)

### 1. Frutiger Aqua Wet-Gel Pill Button (with Top Glass Specular Dome)
```tsx
<button className="relative inline-flex items-center justify-center px-6 py-2.5 rounded-full font-extrabold uppercase tracking-wider text-[#03101C] border border-white/80 bg-gradient-to-b from-[#9BF8FF] via-[#00E5FF] to-[#0088FF] shadow-[0_0_18px_rgba(0,240,255,0.65),inset_0_-3px_6px_rgba(0,30,90,0.45)] hover:shadow-[0_0_26px_rgba(0,240,255,0.95)] transition-all">
  <span className="pointer-events-none absolute inset-x-2.5 top-[2px] h-[44%] rounded-full bg-gradient-to-b from-white/90 via-white/45 to-transparent" />
  <span className="relative z-10">LAUNCH AQUA</span>
</button>
```

### 2. Liquid Chrome Outset Bevel Button
Use directional borders (`border-t-white border-l-white border-r-[#475569] border-b-[#1E293B]`) over a 3-stop metallic silver gradient (`from-white via-[#D5DFEC] to-[#98A6BD]`), inverting border polarity on `:active`.

### 3. Millennium System Dialog Card
Wrap every card in an outset metallic bevel with a top gradient title bar (`_`, `□`, `×` controls where `_` toggles window-shade collapse) and a bottom recessed status bar (`STATUS: MILLENNIUM_KERNEL_OK | 128kbps STEREO`).
