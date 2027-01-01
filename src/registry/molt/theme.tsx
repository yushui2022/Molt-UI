import React, { createContext, useContext, useState, useEffect } from 'react';
import { preloadNaiwaSprites } from './sfx';

export type MoltSkin = 'naiwa' | 'y2k' | 'slop';

export interface MoltSkinMeta {
  id: MoltSkin;
  name: string;
  nameZh: string;
  badge: string;
  tagline: string;
  taglineZh: string;
  accentHex: string;
}

export const MOLT_SKINS: Record<MoltSkin, MoltSkinMeta> = {
  naiwa: {
    id: 'naiwa',
    name: 'Naiwa 3D Soft-Clay',
    nameZh: '奶娃抽象 3D 软胶风',
    badge: '🍼 纯正奶娃 // DUANG~DUANG 大肚肚',
    tagline: 'Bald bowling-pin 3D soft-clay gradients, milky-cream belly frames, coal-mining smoky-brown paws & uncanny deadpan body-built interactions.',
    taglineZh: '纯正保龄球秃头蛋黄 3D 软胶材质、奶白大肚皮实体框、渐变挖煤手脚焦糖棕层次与豆绿死鱼眼瞳孔地震抽象交互（无尾巴、无吻部、无纯黑硬边）。',
    accentHex: '#FFC629',
  },
  y2k: {
    id: 'y2k',
    name: 'Y2K Millennium',
    nameZh: '千禧年亚文化',
    badge: '💿 Y2K // CYBER 2000',
    tagline: 'Liquid silver chrome, Frutiger Aqua wet-gel pills, beveled OS windows & Winamp neon LEDs.',
    taglineZh: '液态金属铬合金、千禧半透明果冻高光按钮、复古系统弹窗与霓虹频谱。',
    accentHex: '#00F0FF',
  },
  slop: {
    id: 'slop',
    name: 'Before: AI Slop',
    nameZh: '蜕皮前：AI 塑料风',
    badge: '🤖 BEFORE // 默认紫蓝塑料味',
    tagline: 'The generic indigo-to-purple SaaS template every LLM spits out by default. Click another skin to molt!',
    taglineZh: '大模型默认吐出的千篇一律紫蓝渐变白底卡片——点击上方皮肤立刻「蜕皮」！',
    accentHex: '#6366F1',
  },
};

interface MoltContextValue {
  skin: MoltSkin;
  setSkin: (skin: MoltSkin) => void;
  moltCount: number;
}

const MoltContext = createContext<MoltContextValue>({
  skin: 'naiwa',
  setSkin: () => {},
  moltCount: 0,
});

export function MoltProvider({
  defaultSkin = 'naiwa',
  children,
}: {
  defaultSkin?: MoltSkin;
  children: React.ReactNode;
}) {
  const [skin, setSkinState] = useState<MoltSkin>(defaultSkin);
  const [moltCount, setMoltCount] = useState(0);

  const setSkin = (next: MoltSkin) => {
    setSkinState((prev) => {
      if (prev !== next) setMoltCount((c) => c + 1);
      return next;
    });
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-molt-skin', skin);
  }, [skin]);

  useEffect(() => {
    preloadNaiwaSprites();
  }, []);

  return (
    <MoltContext.Provider value={{ skin, setSkin, moltCount }}>
      {children}
    </MoltContext.Provider>
  );
}

export function useMoltSkin(override?: MoltSkin): MoltSkin {
  const ctx = useContext(MoltContext);
  return override ?? ctx.skin;
}

export function useMolt() {
  return useContext(MoltContext);
}
