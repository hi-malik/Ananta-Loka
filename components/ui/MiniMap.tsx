'use client';

import type { DivineRealm } from '@/types/deity';

interface MiniMapProps {
  realms: DivineRealm[];
  activeRealmId: string;
  onSelectRealm: (realmId: string) => void;
}

export function MiniMap({ realms, activeRealmId, onSelectRealm }: MiniMapProps) {
  const activeRealm = realms.find((realm) => realm.id === activeRealmId) ?? realms[0];

  return (
    <aside className="pointer-events-auto fixed bottom-4 right-4 z-30 hidden w-[250px] rounded-[28px] lg:block">
      <div className="glass-panel rounded-[28px] p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="section-title">Cosmic map</p>
            <p className="mt-2 text-sm text-slate-300">Tap a realm to travel</p>
          </div>
          <span className="deity-chip">{activeRealm.name}</span>
        </div>

        <div className="relative mt-4 aspect-square rounded-full border border-white/10 bg-[radial-gradient(circle_at_center,_rgba(82,135,255,0.16),_rgba(7,11,22,0.5)_52%,_rgba(0,0,0,0.28)_72%)]">
          <div className="absolute inset-[12%] rounded-full border border-white/10" />
          <div className="absolute inset-[28%] rounded-full border border-white/8" />
          {realms.map((realm) => {
            const left = 50 + (realm.center[0] / 180) * 36;
            const top = 50 + (realm.center[2] / 180) * 36;
            const active = realm.id === activeRealmId;
            return (
              <button
                key={realm.id}
                type="button"
                aria-label={`Travel to ${realm.name}`}
                onClick={() => onSelectRealm(realm.id)}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  width: active ? 20 : 14,
                  height: active ? 20 : 14,
                  borderColor: active ? '#ffffff' : 'rgba(255,255,255,0.18)',
                  background: realm.accent,
                  boxShadow: active ? `0 0 18px ${realm.accent}` : 'none',
                }}
              />
            );
          })}
        </div>
      </div>
    </aside>
  );
}
