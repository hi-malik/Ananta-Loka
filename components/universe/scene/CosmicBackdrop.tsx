'use client';

import { Sparkles, Stars } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

interface CosmicBackdropProps {
  reducedMotion: boolean;
}

interface OrbData {
  position: [number, number, number];
  scale: number;
  color: string;
  opacity: number;
}

export function CosmicBackdrop({ reducedMotion }: CosmicBackdropProps) {
  const groupRef = useRef<THREE.Group>(null);

  const nebulas = useMemo<OrbData[]>(
    () => [
      { position: [-80, 20, -140], scale: 42, color: '#3e60ff', opacity: 0.12 },
      { position: [120, 18, -120], scale: 36, color: '#8a4bff', opacity: 0.1 },
      { position: [-150, 44, 40], scale: 54, color: '#5ec7ff', opacity: 0.08 },
      { position: [50, 62, 140], scale: 48, color: '#ffb769', opacity: 0.06 },
      { position: [10, -14, 160], scale: 62, color: '#447cff', opacity: 0.08 },
      { position: [150, 54, 40], scale: 38, color: '#7fe7ff', opacity: 0.07 },
    ],
    [],
  );

  const celestialBodies = useMemo<OrbData[]>(
    () => [
      { position: [-46, 48, 96], scale: 4.6, color: '#d9efff', opacity: 0.85 },
      { position: [112, 34, 118], scale: 5.8, color: '#ffd46a', opacity: 0.8 },
      { position: [-132, 18, -32], scale: 3.9, color: '#8fc6ff', opacity: 0.74 },
      { position: [162, 72, -12], scale: 5.2, color: '#cabdff', opacity: 0.68 },
      { position: [22, 88, -98], scale: 4.2, color: '#9ce0ff', opacity: 0.7 },
    ],
    [],
  );

  useFrame((_, delta) => {
    if (!groupRef.current || reducedMotion) {
      return;
    }

    groupRef.current.rotation.y += delta * 0.006;
  });

  return (
    <group ref={groupRef}>
      <Stars radius={340} depth={180} count={5200} factor={6} saturation={0} fade speed={reducedMotion ? 0.08 : 0.22} />
      <Sparkles
        count={140}
        size={7}
        scale={[280, 180, 280]}
        speed={reducedMotion ? 0.06 : 0.16}
        color="#a8cbff"
        opacity={0.6}
      />

      {nebulas.map((nebula) => (
        <mesh key={`${nebula.position.join('-')}-${nebula.color}`} position={nebula.position}>
          <sphereGeometry args={[nebula.scale, 24, 24]} />
          <meshBasicMaterial
            color={nebula.color}
            transparent
            opacity={nebula.opacity}
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}

      {celestialBodies.map((orb) => (
        <group key={`${orb.position.join('-')}-${orb.scale}`} position={orb.position}>
          <mesh>
            <sphereGeometry args={[orb.scale, 24, 24]} />
            <meshBasicMaterial color={orb.color} transparent opacity={orb.opacity} toneMapped={false} />
          </mesh>
          <mesh>
            <sphereGeometry args={[orb.scale * 1.8, 24, 24]} />
            <meshBasicMaterial
              color={orb.color}
              transparent
              opacity={orb.opacity * 0.12}
              toneMapped={false}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
