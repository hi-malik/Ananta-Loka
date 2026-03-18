'use client';

import { motion } from 'framer-motion';
import type { DeityInfo } from '@/types/deity';

interface SidebarNavigatorProps {
  deities: DeityInfo[];
  selectedDeityId: string | null;
  activeRealmId: string;
  activeRealmName: string;
  compact: boolean;
  onSelectDeity: (id: string) => void;
}

export function SidebarNavigator({
  deities,
  selectedDeityId,
  activeRealmId,
  activeRealmName,
  compact,
  onSelectDeity,
}: SidebarNavigatorProps) {
  const featured = deities.filter((deity) => deity.featured);
  const constellation = deities.filter((deity) => !deity.featured);

  return (
    <motion.aside
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-auto fixed left-4 top-[110px] z-30 hidden max-h-[calc(100vh-150px)] overflow-hidden rounded-[28px] lg:block ${compact ? 'w-[280px]' : 'w-[320px]'}`}
    >
      <div className="glass-panel h-full overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4">
          <div>
            <p className="section-title">Divine navigator</p>
            <p className="mt-2 text-sm text-slate-300">Quick travel by deity and realm</p>
          </div>
          <span className="deity-chip">{activeRealmName}</span>
        </div>

        <div className="gold-divider" />

        <div className="cosmic-scroll max-h-[calc(100vh-240px)] space-y-6 overflow-y-auto px-4 py-4">
          <section>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-sky-100/70">Featured realms</p>
            <div className="space-y-2">
              {featured.map((deity) => {
                const active = selectedDeityId === deity.id || activeRealmId === deity.realmId;
                return (
                  <button
                    key={deity.id}
                    type="button"
                    onClick={() => onSelectDeity(deity.id)}
                    className={`w-full rounded-2xl border px-4 py-3 text-left transition-all ${
                      active
                        ? 'border-white/20 bg-white/10 text-white shadow-[0_0_28px_rgba(98,166,255,0.16)]'
                        : 'border-white/6 bg-white/[0.03] text-slate-200 hover:border-white/12 hover:bg-white/[0.06]'
                    }`}
                    style={{ boxShadow: active ? `0 0 24px ${deity.colorTheme.panelGlow}` : undefined }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: deity.colorTheme.accent }} />
                      <div className="min-w-0">
                        <p className="font-semibold text-white">{deity.name}</p>
                        <p className="truncate text-xs text-slate-400">{deity.markerLabel} - {deity.realm}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <section>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-sky-100/70">Additional deities</p>
            <div className="grid grid-cols-2 gap-2">
              {constellation.map((deity) => {
                const active = selectedDeityId === deity.id;
                return (
                  <button
                    key={deity.id}
                    type="button"
                    onClick={() => onSelectDeity(deity.id)}
                    className={`rounded-2xl border px-3 py-3 text-left text-sm transition-all ${
                      active
                        ? 'border-white/16 bg-white/10 text-white'
                        : 'border-white/6 bg-white/[0.03] text-slate-200 hover:border-white/12 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full" style={{ background: deity.colorTheme.accent }} />
                      <span className="truncate">{deity.name}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-xs leading-6 text-slate-400">
            Scroll away or click elsewhere to let the hologram panel dissolve and continue free exploration.
          </section>
        </div>
      </div>
    </motion.aside>
  );
}
