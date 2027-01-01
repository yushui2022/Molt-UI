---
name: molt-naiwa
description: Design and build web interfaces in the authentic Naiwa 3D Body-Built Soft-Clay aesthetic (纯正奶娃 3D 肉体构建软胶风): 100% smooth bald pear-shaped golden 3D clay gradients (#FFE57F -> #FFC629 -> #FFA800, zero dorsal spikes or horns!), milky-cream physical belly & swallowed-screen frames (#FAF2DF / #FFFDF8), coal-mining smoky caramel-brown paws & typography (#4A3510 — NEVER harsh pure black borders!), solid sage-green deadpan spherical eyeballs (#96C283), and 114 controls built directly out of Naiwa's body anatomy.
---

# Molt-UI: Authentic Naiwa 3D Body-Built Soft-Clay Skin (`naiwa`)

## Visual DNA & Palette (Strict Pure Naiwa Anatomy)

1. **Pure Naiwa Anatomy**: Naiwa (奶娃) has a **100% smooth bald bowling-pin/pear-shaped golden-yellow head (zero dorsal spikes or horns)**, **solid sage-green deadpan spherical eyeballs (`#96C283`) with round black pupil dots (no white cartoon sclera ring)**, a **flat deadpan horizontal slit mouth (`—`)**, **milky-cream belly hide (`#FAF2DF`)**, and **airbrushed smoky coal-dust dark-brown blunt 3-finger/5-finger hands & feet (`#6B5133 -> #3A2917`, "挖煤手脚")**.
2. **Build ON Naiwa's Body — Never Just Paste a Sticker Next to a White Box**: Inputs live inside `<NaiwaSausageFrame />` (3D head + stretched belly + `×` butt), textareas & feature cards live inside Naiwa's swallowed-screen torso (`ui-swallowed-screen.png`) or flying-squirrel belly hide (`ui-flying-squirrel-rug.png`), switches plug into nostrils (`NaiwaNostrilOutletSwitch`) or slap twin butt cheeks (`NaiwaButtCheekSegmented`), ratings/synths play 8 upper chomper teeth (`NaiwaTeethPianoSynth`), and radial gauges curve Naiwa's spine into an `O`-ring (`NaiwaDonutRingProgress`) or 180° backbend (`NaiwaBackbendSpeedometer`).
3. **ZERO harsh black comic borders**: Never put `3px solid #000` neobrutalist borders on yellow backgrounds. Use smoky caramel brown (`#4A3510`) for typography and warm amber 3D clay elevation shadows.

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--naiwa-bg` | `#FFFBF0` | Warm milky custard ambient backdrop with soft golden & sage-green radial glows |
| `--naiwa-belly` | `#FFFDF8` → `#FFF9EC` | Milky-cream belly surface with `1px solid #F3D999` & warm amber ambient elevation |
| `--naiwa-yolk` | `linear-gradient(180deg, #FFE57F 0%, #FFC928 55%, #FFA800 100%)` | 3D egg-yolk squishy primary capsule & body skin |
| `--naiwa-caramel` | `#4A3510` / `#8C6D3F` | Primary & secondary text echoing smoky coal-mining paws (never `#000`) |
| `--naiwa-jade` | `#96C283` / `#4FB383` | Solid sage-green eyeball & active status accent |

## Essential Component Idioms

### 1. Body-Built Swallowed-Screen Container (`NaiwaSwallowedCard` / `MoltTextarea`)
```tsx
import { NaiwaSwallowedCard, NaiwaNostrilOutletSwitch, NaiwaTeethPianoSynth } from '@/components/molt';

<NaiwaSwallowedCard title="Agent Memory Core" badge="LIVE">
  <div className="flex flex-wrap items-center gap-4">
    <NaiwaNostrilOutletSwitch plugged={true} onChange={() => {}} />
    <NaiwaTeethPianoSynth />
  </div>
</NaiwaSwallowedCard>
```

### 2. Duang~Duang 3D Egg-Yolk Soft-Clay Pill Button
```tsx
<button className="relative inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-bold text-[#4A3208] bg-gradient-to-b from-[#FFE57F] via-[#FFC928] to-[#FFA800] border border-[#FFD966]/90 shadow-[0_4px_0_0_#E08900,0_10px_20px_-4px_rgba(245,158,11,0.38),inset_0_2px_2px_rgba(255,255,255,0.85)] hover:-translate-y-[1.5px] active:translate-y-[3px] active:scale-x-[1.04] active:scale-y-[0.94] active:shadow-[0_1px_0_0_#E08900] transition-all duration-150">
  duang~ 戳一下大肚肚
</button>
```
