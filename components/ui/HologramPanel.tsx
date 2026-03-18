'use client';

import { motion } from 'framer-motion';
import { PRACTICE_NOTE } from '@/data/deities';
import type { DeityInfo } from '@/types/deity';

interface HologramPanelProps {
  deity: DeityInfo;
  onClose: () => void;
}

export function HologramPanel({ deity, onClose }: HologramPanelProps) {
  return (
    <motion.aside
      initial={{ opacity: 0, x: 36, scale: 0.97, filter: 'blur(6px)' }}
      animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, x: 40, scale: 0.97, filter: 'blur(4px)' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-auto fixed right-4 top-[108px] z-40 w-[min(440px,calc(100vw-2rem))] overflow-hidden rounded-[30px]"
      style={{ boxShadow: `0 0 40px ${deity.colorTheme.panelGlow}` }}
    >
      <div className="glass-panel-strong hologram-panel scanlines flex max-h-[calc(100vh-128px)] flex-col overflow-hidden rounded-[30px] border" style={{ borderColor: deity.colorTheme.accent }}>
        <div className="flex items-start justify-between gap-4 px-6 pt-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="deity-chip">{deity.realm}</span>
              <span className="deity-chip">{deity.markerLabel}</span>
            </div>
            <h3 className="mt-4 font-serif text-4xl text-white">{deity.name}</h3>
            <p className="mt-1 text-sm uppercase tracking-[0.22em] text-sky-100/65">{deity.title}</p>
          </div>
          <button type="button" className="sacred-button-secondary shrink-0" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="px-6 pb-6 pt-4 text-sm leading-7 text-slate-200">
          {deity.shortDescription}
        </div>

        <div className="gold-divider" />

        <div className="cosmic-scroll flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <section>
            <p className="section-title">Story and sacred relevance</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">{deity.fullDescription}</p>
          </section>

          <section>
            <p className="section-title">Mantra or simple prayer</p>
            <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="font-serif text-2xl text-white">{deity.mantra}</p>
              <p className="mt-2 text-xs leading-6 text-slate-400">
                Chant softly, respectfully, and according to your comfort and tradition.
              </p>
            </div>
          </section>

          <section>
            <p className="section-title">Role and symbolism</p>
            <div className="mt-3 space-y-2">
              {deity.symbolism.map((item) => (
                <div key={item} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </section>

          <section>
            <p className="section-title">Key attributes</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {deity.attributes.map((attribute) => (
                <div key={attribute.label} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-sky-100/60">{attribute.label}</p>
                  <p className="mt-2 text-sm leading-6 text-white">{attribute.value}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <p className="section-title">How to pray</p>
            <ol className="mt-3 space-y-3">
              {deity.howToPray.map((item, index) => (
                <li key={item} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-slate-200">
                  <span className="mr-3 inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/12 text-xs text-sky-100/80">
                    {index + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </section>

          <section>
            <p className="section-title">Best day, time, and rituals</p>
            <div className="mt-3 space-y-2">
              {deity.bestDayTimeRituals.map((item) => (
                <div key={item} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </section>

          <section>
            <p className="section-title">Offerings and devotional practices</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {deity.offerings.map((item) => (
                <span key={item} className="deity-chip">
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section>
            <p className="section-title">Festivals and observances</p>
            <div className="mt-3 space-y-2">
              {deity.festivals.map((item) => (
                <div key={item} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-xs leading-6 text-slate-400">
            {PRACTICE_NOTE}
          </section>
        </div>
      </div>
    </motion.aside>
  );
}
