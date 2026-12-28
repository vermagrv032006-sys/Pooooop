import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { ASSETS } from '../data/siteConfig';
import { ImageLightbox, LightboxImage, SafeImage } from './UiBlocks';

export type PhoneScreenKey = 'home' | 'menu' | 'mine' | 'events';

interface ScreenMeta {
  key: PhoneScreenKey;
  label: string;
  src: string;
  alt: string;
  caption: string;
}

export const POP717_SCREENS: Record<PhoneScreenKey, ScreenMeta> = {
  home: {
    key: 'home',
    label: 'Home',
    src: ASSETS.screens.home,
    alt: 'POP717 home screen showing Download our APP bar, Welcome login, provider tabs, and Popular games',
    caption: 'POP717 Home screen',
  },
  menu: {
    key: 'menu',
    label: 'Side Menu',
    src: ASSETS.screens.menu,
    alt: 'POP717 side menu showing Gift Code, VIP cards, and all 24 game studios',
    caption: 'POP717 Side Menu',
  },
  mine: {
    key: 'mine',
    label: 'Mine & VIP',
    src: ASSETS.screens.vip,
    alt: 'POP717 Mine and VIP screen showing rupee balance, Deposit, Withdraw, Support, Reports, Invite, and Redeem Code',
    caption: 'POP717 Mine & VIP page',
  },
  events: {
    key: 'events',
    label: 'Events',
    src: ASSETS.screens.events,
    alt: 'POP717 Events screen with VIP, History, Pending tabs, date filter, and bonus total',
    caption: 'POP717 Events screen',
  },
};

const TAB_ORDER: PhoneScreenKey[] = ['home', 'menu', 'mine', 'events'];

export function RealPhoneFrame({
  screenKey,
  size = 'md',
  floating = false,
  onZoom,
}: {
  screenKey: PhoneScreenKey;
  size?: 'sm' | 'md';
  floating?: boolean;
  onZoom?: (image: LightboxImage) => void;
}) {
  const screen = POP717_SCREENS[screenKey];
  const widthClass = size === 'sm' ? 'w-[228px]' : 'w-[268px] sm:w-[292px]';

  return (
    <div className={`relative mx-auto ${widthClass} ${floating ? 'animate-float' : ''}`}>
      {/* Soft ambient glow behind phone matching competitor polish */}
      <div
        aria-hidden="true"
        className="animate-ambient-glow pointer-events-none absolute -inset-4 rounded-[3.2rem] bg-gradient-to-b from-[#0D6EBD]/20 via-[#7C3AED]/15 to-[#F59E0B]/15 blur-2xl"
      />
      <div className="relative rounded-[2.6rem] bg-slate-950 p-[9px] shadow-[0_24px_55px_-18px_rgba(11,58,122,0.45)] ring-1 ring-slate-800">
        {/* Top Dynamic Island notch */}
        <div
          aria-hidden="true"
          className="absolute top-[15px] left-1/2 -translate-x-1/2 z-10 h-[16px] w-[72px] rounded-full bg-slate-950/95"
        />
        <button
          type="button"
          onClick={() => onZoom?.({ src: screen.src, alt: screen.alt, caption: screen.caption })}
          aria-label={`Zoom ${screen.caption}`}
          className="group relative block w-full overflow-hidden rounded-[2rem] bg-[#160D2A] cursor-zoom-in"
        >
          <SafeImage
            src={screen.src}
            alt={screen.alt}
            width={501}
            height={968}
            eager={screenKey === 'home'}
            fetchPriority={screenKey === 'home' ? 'high' : undefined}
            className="w-full h-auto block object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </button>
      </div>
    </div>
  );
}

export function InteractivePhoneShowcase({
  initialScreen = 'home',
  showLiveBadge = true,
}: {
  initialScreen?: PhoneScreenKey;
  showLiveBadge?: boolean;
}) {
  const [active, setActive] = useState<PhoneScreenKey>(initialScreen);
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);
  const current = POP717_SCREENS[active];

  return (
    <div className="flex flex-col items-center gap-5">
      {showLiveBadge && (
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-extrabold tracking-wide text-emerald-800">
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <span>LIVE · POP717</span>
        </div>
      )}

      {/* Clean switcher tabs */}
      <div
        role="tablist"
        aria-label="POP717 app screens"
        className="flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100/90 p-1"
      >
        {TAB_ORDER.map((key) => {
          const isSelected = active === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActive(key)}
              className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs sm:text-[13px] font-bold transition-all whitespace-nowrap ${
                isSelected
                  ? 'bg-[#0D6EBD] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-white/70 hover:text-[#0B3A7A]'
              }`}
            >
              {POP717_SCREENS[key].label}
            </button>
          );
        })}
      </div>

      {/* Animated real screenshot inside iPhone frame */}
      <div key={active} className="animate-screen-swap pt-1">
        <RealPhoneFrame screenKey={active} size="md" floating onZoom={setLightbox} />
      </div>

      {/* Open Full Screen action matching competitor video */}
      <button
        type="button"
        onClick={() =>
          setLightbox({
            src: current.src,
            alt: current.alt,
            caption: current.caption,
          })
        }
        className="cta-sheen inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#0D6EBD] px-5 py-2 text-sm font-bold text-white shadow-sm hover:bg-[#095594] transition-colors"
      >
        <Maximize2 className="h-4 w-4" aria-hidden="true" />
        <span>Open Full Screen</span>
      </button>

      <p className="text-xs text-slate-500 text-center max-w-sm">
        Tap tabs above to switch screens or click the phone to zoom into {current.caption}.
      </p>

      <ImageLightbox image={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
