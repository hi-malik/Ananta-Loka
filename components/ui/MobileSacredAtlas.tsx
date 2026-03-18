'use client';

import { PRACTICE_NOTE } from '@/data/deities';
import type { DeityInfo, DivineRealm } from '@/types/deity';

interface MobileSacredAtlasProps {
  deities: DeityInfo[];
  realms: DivineRealm[];
  selectedDeityId: string | null;
  activeRealmId: string;
  audioEnabled: boolean;
  audioSupported: boolean;
  onSelectDeity: (id: string) => void;
  onSelectRealm: (realmId: string) => void;
  onToggleAudio: () => void | Promise<void>;
  onHome: () => void;
  onClosePanel: () => void;
}

export function MobileSacredAtlas({
  deities,
  realms,
  selectedDeityId,
  activeRealmId,
  audioEnabled,
  audioSupported,
  onSelectDeity,
  onSelectRealm,
  onToggleAudio,
  onHome,
  onClosePanel,
}: MobileSacredAtlasProps) {
  const selectedDeity = deities.find((deity) => deity.id === selectedDeityId) ?? null;
  const activeRealm = realms.find((realm) => realm.id === activeRealmId) ?? realms[0];

  return (
    <main className="min-h-screen overflow-y-auto bg-[radial-gradient(circle_at_top,_rgba(80,110,255,0.26),_transparent_30%),radial-gradient(circle_at_bottom,_rgba(255,179,79,0.12),_transparent_28%),#02030a] px-4 pb-10 pt-4 text-slate-100">
      <header className="glass-panel-strong sticky top-4 z-20 rounded-[28px] px-4 py-4">
        <p className="text-[10px] uppercase tracking-[0.42em] text-sky-200/70">Sacred Cosmic Universe</p>
        <h1 className="mt-2 font-serif text-3xl text-white">Mobile devotional atlas</h1>
        <p className="mt-2 text-sm leading-7 text-slate-300">
          Explore the deity realms in a touch-friendly format while keeping all prayer guidance, mythology, and symbolism accessible.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="sacred-button-secondary" onClick={onHome}>
            Cosmic ocean
          </button>
          <button type="button" className="sacred-button-secondary" onClick={() => void onToggleAudio()}>
            {audioSupported ? (audioEnabled ? 'Mute ambience' : 'Unmute ambience') : 'Audio unavailable'}
          </button>
        </div>
      </header>

      <section className="glass-panel-strong mt-4 rounded-[28px] p-5">
        <p className="section-title">Current realm</p>
        <h2 className="mt-3 font-serif text-3xl text-white">{activeRealm.name}</h2>
        <p className="mt-2 text-sm leading-7 text-slate-300">{activeRealm.description}</p>
      </section>

      <section className="mt-4 overflow-x-auto">
        <div className="flex min-w-max gap-2 pb-1">
          {realms.map((realm) => {
            const active = realm.id === activeRealmId;
            return (
              <button
                key={realm.id}
                type="button"
                className={`deity-chip border ${active ? 'border-white/30 bg-white/12 text-white' : 'border-white/8 bg-white/[0.05] text-slate-200'}`}
                onClick={() => {
                  onClosePanel();
                  onSelectRealm(realm.id);
                }}
              >
                {realm.name}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-4 grid gap-3">
        {deities.map((deity) => {
          const active = selectedDeityId === deity.id;
          return (
            <button
              key={deity.id}
              type="button"
              onClick={() => onSelectDeity(deity.id)}
              className={`glass-panel rounded-[24px] p-5 text-left transition-all ${active ? 'border-white/24 bg-white/[0.09]' : ''}`}
              style={{ boxShadow: active ? `0 0 28px ${deity.colorTheme.panelGlow}` : undefined }}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-serif text-2xl text-white">{deity.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.22em] text-sky-100/65">{deity.title}</p>
                </div>
                <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: deity.colorTheme.accent }} />
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-300">{deity.shortDescription}</p>
            </button>
          );
        })}
      </section>

      {selectedDeity && (
        <section className="glass-panel-strong mt-4 rounded-[28px] p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="deity-chip">{selectedDeity.realm}</span>
              <h2 className="mt-3 font-serif text-3xl text-white">{selectedDeity.name}</h2>
              <p className="mt-1 text-xs uppercase tracking-[0.22em] text-sky-100/65">{selectedDeity.title}</p>
            </div>
            <button type="button" className="sacred-button-secondary" onClick={onClosePanel}>
              Close
            </button>
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-300">{selectedDeity.fullDescription}</p>

          <div className="mt-5 space-y-4 text-sm">
            <div>
              <p className="section-title">Mantra</p>
              <p className="mt-2 font-serif text-2xl text-white">{selectedDeity.mantra}</p>
            </div>
            <div>
              <p className="section-title">How to pray</p>
              <div className="mt-2 space-y-2">
                {selectedDeity.howToPray.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-slate-200">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="section-title">Offerings</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedDeity.offerings.map((item) => (
                  <span key={item} className="deity-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="section-title">Common observances</p>
              <div className="mt-2 space-y-2">
                {selectedDeity.bestDayTimeRituals.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-slate-200">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-xs leading-6 text-slate-400">
              {PRACTICE_NOTE}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
