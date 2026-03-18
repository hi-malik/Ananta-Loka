'use client';

import { Html, useCursor } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { DeityInfo, Vec3 } from '@/types/deity';

interface DeityMarkerProps {
  deity: DeityInfo;
  position: Vec3;
  selected: boolean;
  reducedMotion: boolean;
  onSelect: (id: string) => void;
}

export function DeityMarker({ deity, position, selected, reducedMotion, onSelect }: DeityMarkerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const currentScaleRef = useRef(1);
  const [hovered, setHovered] = useState(false);

  useCursor(hovered);

  const pulseBase = useMemo(() => Math.random() * Math.PI * 2, []);
  const tempVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    if (!groupRef.current) {
      return;
    }

    const distance = state.camera.position.distanceTo(groupRef.current.getWorldPosition(tempVec));
    const proximity = THREE.MathUtils.clamp(1 - distance / 120, 0.25, 1.25);
    const pulse = reducedMotion ? 1 : 1 + Math.sin(state.clock.elapsedTime * 1.8 + pulseBase) * 0.04;
    const emphasis = selected ? 1.18 : hovered ? 1.1 : 1;
    const targetScale = emphasis * pulse * (0.78 + proximity * 0.4);

    const clampedDelta = Math.min(delta, 0.05);
    currentScaleRef.current = THREE.MathUtils.lerp(
      currentScaleRef.current,
      targetScale,
      1 - Math.exp(-clampedDelta * 8),
    );
    groupRef.current.scale.setScalar(currentScaleRef.current);
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh
        onClick={(event) => {
          event.stopPropagation();
          onSelect(deity.id);
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={(event) => {
          event.stopPropagation();
          setHovered(false);
        }}
      >
        <sphereGeometry args={[2.4, 18, 18]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshBasicMaterial
          color={deity.colorTheme.accent}
          transparent
          opacity={selected ? 0.44 : 0.22}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.4, 1.65, 48]} />
        <meshBasicMaterial
          color={selected ? '#ffffff' : deity.colorTheme.accent}
          transparent
          opacity={selected ? 0.85 : 0.48}
          toneMapped={false}
        />
      </mesh>

      <mesh position={[0, 2.3, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 3.6, 12]} />
        <meshBasicMaterial color={deity.colorTheme.accent} transparent opacity={0.3} toneMapped={false} />
      </mesh>

      <mesh position={[0, 4.3, 0]}>
        <sphereGeometry args={[0.26, 16, 16]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.92} toneMapped={false} />
      </mesh>

      {(hovered || selected) && (
        <Html position={[0, 5.4, 0]} center distanceFactor={12} sprite>
          <div
            className="pointer-events-none rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.25em] text-white shadow-2xl"
            style={{
              background: 'rgba(10, 16, 30, 0.78)',
              borderColor: deity.colorTheme.accent,
              boxShadow: `0 0 24px ${deity.colorTheme.panelGlow}`,
            }}
          >
            {deity.name}
          </div>
        </Html>
      )}
    </group>
  );
}
