'use client';

import { AnimatePresence } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { FallbackBoot } from '@/components/app/FallbackBoot';
import { UniverseCanvas } from '@/components/universe/UniverseCanvas';
import { DEITIES } from '@/data/deities';
import { DIVINE_REALMS } from '@/data/realms';
import { useAmbientAudio } from '@/hooks/useAmbientAudio';
import { useReducedMotionPreference } from '@/hooks/useReducedMotion';
import { useViewportProfile } from '@/hooks/useViewportProfile';
import { HologramPanel } from '@/components/ui/HologramPanel';
import { InstructionsOverlay } from '@/components/ui/InstructionsOverlay';
import { IntroOverlay } from '@/components/ui/IntroOverlay';
import { MiniMap } from '@/components/ui/MiniMap';
import { MobileSacredAtlas } from '@/components/ui/MobileSacredAtlas';
import { SidebarNavigator } from '@/components/ui/SidebarNavigator';
import { TopBar } from '@/components/ui/TopBar';

export function SacredUniverseApp() {
  const reducedMotion = useReducedMotionPreference();
  const viewport = useViewportProfile();
  const audio = useAmbientAudio();

  const [entered, setEntered] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [activeRealmId, setActiveRealmId] = useState('cosmic-ocean');
  const [selectedDeityId, setSelectedDeityId] = useState<string | null>(null);

  const deityMap = useMemo(
    () => Object.fromEntries(DEITIES.map((deity) => [deity.id, deity])) as Record<string, (typeof DEITIES)[number]>,
    [],
  );

  const selectedDeity = selectedDeityId ? deityMap[selectedDeityId] : null;
  const activeRealm = DIVINE_REALMS.find((realm) => realm.id === activeRealmId) ?? DIVINE_REALMS[0];
  const ready = viewport.isMobileFallback || sceneReady;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedDeityId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (audio.enabled) {
      audio.applyRegionProfile(activeRealmId);
    }
  }, [activeRealmId, audio.applyRegionProfile, audio.enabled]);

  const handleEnter = async () => {
    setEntered(true);
    await audio.start();
    audio.applyRegionProfile(activeRealmId);
  };

  const handleToggleAudio = async () => {
    if (audio.enabled) {
      audio.stop();
      return;
    }

    await audio.start();
    audio.applyRegionProfile(activeRealmId);
  };

  const handleSelectDeity = (deityId: string) => {
    const deity = deityMap[deityId];

    if (!deity) {
      return;
    }

    setSelectedDeityId(deityId);
    setActiveRealmId(deity.realmId);
    audio.applyRegionProfile(deity.realmId);
    audio.ping();
  };

  const handleTravelToRealm = (realmId: string) => {
    setActiveRealmId(realmId);
    setSelectedDeityId(null);
    audio.applyRegionProfile(realmId);
    audio.ping();
  };

  const handleHome = () => {
    handleTravelToRealm('cosmic-ocean');
  };

  if (!viewport.isMounted) {
    return <FallbackBoot />;
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#02030a] text-slate-100">
      {!viewport.isMobileFallback && (
        <UniverseCanvas
          deities={DEITIES}
          realms={DIVINE_REALMS}
          selectedDeityId={selectedDeityId}
          activeRealmId={activeRealmId}
          reducedMotion={reducedMotion}
          onSelectDeity={handleSelectDeity}
          onTravelToRealm={handleTravelToRealm}
          onClearSelection={() => setSelectedDeityId(null)}
          onSceneReady={() => setSceneReady(true)}
        />
      )}

      {entered && !viewport.isMobileFallback && (
        <>
          <TopBar
            realmName={activeRealm.name}
            compact={viewport.isCompact}
            audioEnabled={audio.enabled}
            audioSupported={audio.supported}
            onToggleAudio={handleToggleAudio}
            onHome={handleHome}
          />
          <InstructionsOverlay compact={viewport.isCompact} />
          <SidebarNavigator
            deities={DEITIES}
            selectedDeityId={selectedDeityId}
            activeRealmId={activeRealmId}
            activeRealmName={activeRealm.name}
            compact={viewport.isCompact}
            onSelectDeity={handleSelectDeity}
          />
          <MiniMap realms={DIVINE_REALMS} activeRealmId={activeRealmId} onSelectRealm={handleTravelToRealm} />

          <div className="pointer-events-none fixed bottom-4 left-4 z-20 hidden max-w-xl rounded-3xl border border-white/8 bg-black/20 px-4 py-3 text-xs leading-6 text-slate-300 backdrop-blur-xl lg:block">
            Drag to orbit the camera. Scroll or use W / S to travel. Click a portal or divine marker to focus the realm and reveal the hologram panel.
          </div>
        </>
      )}

      {entered && viewport.isMobileFallback && (
        <MobileSacredAtlas
          deities={DEITIES}
          realms={DIVINE_REALMS}
          selectedDeityId={selectedDeityId}
          activeRealmId={activeRealmId}
          audioEnabled={audio.enabled}
          audioSupported={audio.supported}
          onSelectDeity={handleSelectDeity}
          onSelectRealm={handleTravelToRealm}
          onToggleAudio={handleToggleAudio}
          onHome={handleHome}
          onClosePanel={() => setSelectedDeityId(null)}
        />
      )}

      <AnimatePresence>
        {entered && !viewport.isMobileFallback && selectedDeity && (
          <HologramPanel deity={selectedDeity} onClose={() => setSelectedDeityId(null)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!entered && (
          <IntroOverlay
            ready={ready}
            audioEnabled={audio.enabled}
            audioSupported={audio.supported}
            mobileFallback={viewport.isMobileFallback}
            onEnter={handleEnter}
            onToggleAudio={handleToggleAudio}
          />
        )}
      </AnimatePresence>

      <footer className="pointer-events-none fixed bottom-2 right-4 z-30 text-[11px] tracking-wide text-slate-400/60">
        Made by Himanshu Malik
      </footer>
    </main>
  );
}
