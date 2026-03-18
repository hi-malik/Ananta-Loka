'use client';

import { AdaptiveDpr, AdaptiveEvents } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Bloom, EffectComposer, Noise, Vignette } from '@react-three/postprocessing';
import { useMemo } from 'react';
import type { DeityInfo, DivineRealm, Vec3 } from '@/types/deity';
import { CosmicBackdrop } from './scene/CosmicBackdrop';
import { ExplorerRig } from './scene/ExplorerRig';
import { MajorRealms } from './scene/MajorRealms';

interface UniverseCanvasProps {
  deities: DeityInfo[];
  realms: DivineRealm[];
  selectedDeityId: string | null;
  activeRealmId: string;
  reducedMotion: boolean;
  onSelectDeity: (id: string) => void;
  onTravelToRealm: (realmId: string) => void;
  onClearSelection: () => void;
  onSceneReady: () => void;
}

function addVectors(base: Vec3, offset: Vec3): Vec3 {
  return [base[0] + offset[0], base[1] + offset[1], base[2] + offset[2]];
}

export function UniverseCanvas({
  deities,
  realms,
  selectedDeityId,
  activeRealmId,
  reducedMotion,
  onSelectDeity,
  onTravelToRealm,
  onClearSelection,
  onSceneReady,
}: UniverseCanvasProps) {
  const deityMap = useMemo(
    () => Object.fromEntries(deities.map((deity) => [deity.id, deity])) as Record<string, DeityInfo>,
    [deities],
  );
  const realmMap = useMemo(
    () => Object.fromEntries(realms.map((realm) => [realm.id, realm])) as Record<string, DivineRealm>,
    [realms],
  );

  const selectedDeity = selectedDeityId ? deityMap[selectedDeityId] : undefined;
  const activeRealm = realmMap[activeRealmId] ?? realms[0];

  const target = (selectedDeity ? selectedDeity.position : activeRealm.cameraTarget) as Vec3;
  const cameraPosition = (selectedDeity
    ? addVectors(selectedDeity.position, selectedDeity.cameraOffset)
    : activeRealm.cameraPosition) as Vec3;

  return (
    <div className="absolute inset-0" onWheelCapture={() => selectedDeityId && onClearSelection()}>
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [38, 18, 48], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onPointerMissed={() => onClearSelection()}
        onCreated={() => onSceneReady()}
      >
        <color attach="background" args={['#02030a']} />
        <fogExp2 attach="fog" args={['#030712', 0.0038]} />

        <ambientLight intensity={0.48} />
        <hemisphereLight intensity={0.58} groundColor="#05060c" color="#8ca2ff" />
        <pointLight position={[0, 42, 0]} color="#90bcff" intensity={120} distance={280} decay={2} />
        <directionalLight position={[42, 52, 28]} color="#fff2d4" intensity={2.2} />

        <ExplorerRig cameraPosition={cameraPosition} target={target} reducedMotion={reducedMotion} onMoveStart={onClearSelection} />
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />

        <CosmicBackdrop reducedMotion={reducedMotion} />
        <MajorRealms
          deities={deities}
          realms={realms}
          selectedDeityId={selectedDeityId}
          activeRealmId={activeRealmId}
          reducedMotion={reducedMotion}
          onSelectDeity={onSelectDeity}
          onTravelToRealm={onTravelToRealm}
        />

        {!reducedMotion && (
          <EffectComposer multisampling={0}>
            <Bloom intensity={0.82} luminanceThreshold={0.68} mipmapBlur />
            <Noise opacity={0.014} />
            <Vignette eskil={false} offset={0.14} darkness={0.78} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
