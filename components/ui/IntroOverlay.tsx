'use client';

import { motion } from 'framer-motion';

interface IntroOverlayProps {
  ready: boolean;
  audioEnabled: boolean;
  audioSupported: boolean;
  mobileFallback: boolean;
  onEnter: () => void | Promise<void>;
  onToggleAudio: () => void | Promise<void>;
}

export function IntroOverlay({
  ready,
  audioEnabled,
  audioSupported,
  mobileFallback,
  onEnter,
  onToggleAudio,
}: IntroOverlayProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(8px)' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-auto absolute inset-0 z-50 flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(91,132,255,0.24),_transparent_30%),radial-gradient(circle_at_20%_80%,_rgba(255,196,88,0.12),_transparent_25%),rgba(2,3,10,0.86)] px-4 py-10"
    >
      <div className="glass-panel-strong relative w-full max-w-4xl overflow-hidden rounded-[36px] px-6 py-8 sm:px-10 sm:py-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(127,231,255,0.14),_transparent_24%),radial-gradient(circle_at_bottom_left,_rgba(255,211,105,0.12),_transparent_22%)]" />

        <div className="relative grid gap-8 lg:grid-cols-[1.2fr,0.8fr] lg:gap-12">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.44em] text-sky-200/70">Enter the Cosmic Divine Universe</p>
            <div className="space-y-4">
              <h1 className="font-serif text-4xl leading-tight text-white sm:text-6xl">
                Explore the realms of Sanatana Dharma
              </h1>
              <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Travel through a sacred cosmic museum where Vishnu rests on Sheshnag in the Kshira Sagara,
                Brahma rises on the lotus of creation, Shiva meditates in celestial stillness, and luminous
                realms reveal the stories, symbolism, and prayer traditions of many deities.
              </p>
            </div>

            <div className="grid gap-3 text-sm text-slate-200 sm:grid-cols-3">
              {[
                'Cinematic 3D universe and sacred atmosphere',
                'Clickable deity markers and hologram knowledge panels',
                'Respectful prayer guidance and realm navigation',
              ].map((item) => (
                <div key={item} className="glass-panel rounded-3xl p-4 leading-6">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6">
            <div className="glass-panel hologram-panel scanlines rounded-[30px] p-6">
              <p className="section-title">Opening invocation</p>
              <p className="mt-4 font-serif text-2xl text-white">Discover the Deities, their stories, symbols, and ways of prayer</p>
              <div className="gold-divider my-5" />
              <p className="text-sm leading-7 text-slate-300">
                {mobileFallback
                  ? 'A mobile devotional atlas will open after entry, with all deity content and navigation optimized for touch.'
                  : 'Drag to look around, scroll to travel, use the divine navigator to move between realms, and click glowing markers to reveal each deity.'}
              </p>
            </div>

            <div className="glass-panel rounded-[30px] p-5">
              <p className="section-title">Manifestation status</p>
              <div className="mt-4 flex items-center gap-3">
                <div className={`h-3 w-3 rounded-full ${ready ? 'bg-emerald-400' : 'bg-amber-300 animate-pulse'}`} />
                <span className="text-sm text-slate-200">
                  {ready ? 'The sacred scene is ready.' : 'Aligning stars, particles, and divine realms...'}
                </span>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button type="button" className="sacred-button" disabled={!ready} onClick={() => void onEnter()}>
                  {ready ? 'Enter the cosmic universe' : 'Preparing the universe'}
                </button>
                <button type="button" className="sacred-button-secondary" onClick={() => void onToggleAudio()}>
                  {audioSupported ? (audioEnabled ? 'Mute ambience' : 'Enable ambience') : 'Audio unavailable'}
                </button>
              </div>
              <p className="mt-4 text-xs leading-6 text-slate-400">
                This experience uses stylized placeholder forms so final deity assets can be replaced later while preserving the atmosphere and structure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
