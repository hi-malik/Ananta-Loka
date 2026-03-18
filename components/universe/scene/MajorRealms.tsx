'use client';

import { Float, Html, Sparkles } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { DeityInfo, DivineRealm, RealmStyle, Vec3 } from '@/types/deity';
import { DeityMarker } from './DeityMarker';

interface MajorRealmsProps {
  deities: DeityInfo[];
  realms: DivineRealm[];
  selectedDeityId: string | null;
  activeRealmId: string;
  reducedMotion: boolean;
  onSelectDeity: (id: string) => void;
  onTravelToRealm: (realmId: string) => void;
}

function calculatePortalPosition(center: Vec3): Vec3 {
  const direction = new THREE.Vector3(center[0], 0, center[2]);

  if (direction.lengthSq() < 0.001) {
    return [center[0], center[1] + 4, center[2] + 10];
  }

  direction.normalize().multiplyScalar(10);
  return [center[0] - direction.x, center[1] + 1.5, center[2] - direction.z];
}

function AnimatedOcean({ reducedMotion }: { reducedMotion: boolean }) {
  const oceanRef = useRef<THREE.Mesh>(null);
  const oceanData = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(150, 150, 34, 34);
    const base = Float32Array.from((geometry.attributes.position as THREE.BufferAttribute).array as ArrayLike<number>);
    return { geometry, base };
  }, []);

  useFrame((state) => {
    if (reducedMotion || !oceanRef.current) {
      return;
    }

    const geometry = oceanData.geometry;
    const position = geometry.attributes.position as THREE.BufferAttribute;
    const time = state.clock.elapsedTime;

    for (let index = 0; index < position.count; index += 1) {
      const stride = index * 3;
      const baseX = oceanData.base[stride];
      const baseY = oceanData.base[stride + 1];
      position.array[stride + 2] =
        Math.sin(baseX * 0.09 + time * 0.55) * 0.42 +
        Math.cos(baseY * 0.11 - time * 0.42) * 0.32 +
        Math.sin((baseX + baseY) * 0.06 + time * 0.28) * 0.14;
    }

    position.needsUpdate = true;
    geometry.computeVertexNormals();
  });

  return (
    <group>
      <mesh ref={oceanRef} geometry={oceanData.geometry} rotation={[-Math.PI / 2, 0, 0]} position={[0, -6.2, 0]}>
        <meshStandardMaterial
          color="#123b8e"
          emissive="#1f58cf"
          emissiveIntensity={0.34}
          roughness={0.22}
          metalness={0.18}
          transparent
          opacity={0.86}
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -6.05, 0]}>
        <ringGeometry args={[14, 28, 72]} />
        <meshBasicMaterial color="#7ab7ff" transparent opacity={0.18} toneMapped={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -5.98, 0]}>
        <ringGeometry args={[32, 54, 72]} />
        <meshBasicMaterial color="#52a0ff" transparent opacity={0.1} toneMapped={false} />
      </mesh>
    </group>
  );
}

function VishnuOceanRealm({ deity, selected, reducedMotion, onSelect }: { deity: DeityInfo; selected: boolean; reducedMotion: boolean; onSelect: (id: string) => void; }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current || reducedMotion) {
      return;
    }

    groupRef.current.position.y = deity.position[1] + Math.sin(state.clock.elapsedTime * 0.35) * 0.18;
    groupRef.current.rotation.y += delta * 0.015;
  });

  return (
    <group ref={groupRef} position={deity.position}>
      <AnimatedOcean reducedMotion={reducedMotion} />
      <pointLight color={deity.colorTheme.accent} intensity={selected ? 34 : 24} distance={80} position={[0, 10, 10]} />
      <Sparkles count={42} scale={[28, 10, 28]} speed={0.12} size={5} color="#89c6ff" opacity={0.65} />

      {[0, 1, 2].map((coil) => (
        <mesh key={coil} rotation={[Math.PI / 2, 0, 0]} position={[0, -1.5 + coil * 0.9, 0]}>
          <torusGeometry args={[8.4 - coil * 0.6, 1.25, 18, 84]} />
          <meshStandardMaterial color="#1f2f73" emissive="#2a5ae6" emissiveIntensity={0.22} roughness={0.38} />
        </mesh>
      ))}

      <mesh position={[0, 0.7, 0]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[1.15, 8.8, 6, 18]} />
        <meshStandardMaterial color="#6d9cff" emissive="#1f55ff" emissiveIntensity={0.18} roughness={0.34} />
      </mesh>
      <mesh position={[5.2, 1.95, 0]}>
        <sphereGeometry args={[1.15, 24, 24]} />
        <meshStandardMaterial color="#6d9cff" emissive="#204dff" emissiveIntensity={0.18} roughness={0.34} />
      </mesh>
      <mesh position={[5.25, 3.3, 0]}>
        <coneGeometry args={[0.7, 1.6, 7]} />
        <meshStandardMaterial color="#e8c169" emissive="#f2ca6d" emissiveIntensity={0.25} metalness={0.3} roughness={0.35} />
      </mesh>
      <mesh position={[1.6, 2.1, 1.75]} rotation={[0.2, 0.1, -0.5]}>
        <capsuleGeometry args={[0.36, 3.2, 6, 12]} />
        <meshStandardMaterial color="#6d9cff" emissive="#1f55ff" emissiveIntensity={0.15} roughness={0.36} />
      </mesh>
      <mesh position={[0.2, 1.9, -1.55]} rotation={[0.15, -0.2, -0.42]}>
        <capsuleGeometry args={[0.34, 2.9, 6, 12]} />
        <meshStandardMaterial color="#6d9cff" emissive="#1f55ff" emissiveIntensity={0.15} roughness={0.36} />
      </mesh>
      <mesh position={[-2.6, 1.95, 2.4]} rotation={[0, 0.4, 0]}>
        <torusGeometry args={[1.25, 0.16, 12, 32]} />
        <meshBasicMaterial color="#f6d474" transparent opacity={0.9} toneMapped={false} />
      </mesh>
      <mesh position={[-0.9, 1.8, -2.2]} rotation={[0.1, 0.2, 0.6]}>
        <coneGeometry args={[0.42, 1.35, 12]} />
        <meshBasicMaterial color="#f4f8ff" transparent opacity={0.78} toneMapped={false} />
      </mesh>

      {[-2.6, -1.7, -0.8, 0.1, 1, 1.9, 2.8].map((offset, index) => (
        <group key={offset} position={[4.8 + index * 0.16, 1.9 + index * 0.06, offset]}>
          <mesh position={[0, 1.85 + index * 0.18, 0]} rotation={[0.08, 0, 0.06]}>
            <cylinderGeometry args={[0.18, 0.24, 3 + index * 0.14, 10]} />
            <meshStandardMaterial color="#20316e" emissive="#2f66ff" emissiveIntensity={0.2} roughness={0.42} />
          </mesh>
          <mesh position={[0, 3.55 + index * 0.18, 0]}>
            <sphereGeometry args={[0.45, 18, 18]} />
            <meshStandardMaterial color="#28408f" emissive="#4f89ff" emissiveIntensity={0.22} roughness={0.36} />
          </mesh>
          <mesh position={[0, 4.15 + index * 0.18, 0]}>
            <coneGeometry args={[0.23, 0.65, 8]} />
            <meshStandardMaterial color="#e9c973" emissive="#f0d07e" emissiveIntensity={0.22} roughness={0.3} />
          </mesh>
        </group>
      ))}

      <DeityMarker deity={deity} position={[0, 7.2, 0]} selected={selected} reducedMotion={reducedMotion} onSelect={onSelect} />
    </group>
  );
}

function CreationLotusRealm({ deity, selected, reducedMotion, onSelect }: { deity: DeityInfo; selected: boolean; reducedMotion: boolean; onSelect: (id: string) => void; }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) {
      return;
    }

    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.18) * 0.08;
  });

  return (
    <group ref={groupRef} position={deity.position}>
      <pointLight color={deity.colorTheme.accent} intensity={selected ? 28 : 20} distance={52} position={[0, 8, 4]} />
      <mesh position={[0, -8.7, 0]}>
        <cylinderGeometry args={[0.22, 0.35, 17.5, 18]} />
        <meshStandardMaterial color="#70d58d" emissive="#7fffad" emissiveIntensity={0.22} roughness={0.45} />
      </mesh>

      {Array.from({ length: 12 }).map((_, index) => {
        const angle = (index / 12) * Math.PI * 2;
        return (
          <mesh
            key={`petal-${angle}`}
            position={[Math.cos(angle) * 3.5, -0.6, Math.sin(angle) * 3.5]}
            rotation={[0, -angle, Math.PI / 2.2]}
          >
            <coneGeometry args={[1.05, 3.4, 4]} />
            <meshStandardMaterial color="#ff8fc9" emissive="#ff8dc5" emissiveIntensity={0.18} roughness={0.34} />
          </mesh>
        );
      })}

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.2, 0]}>
        <torusGeometry args={[3.8, 0.28, 16, 64]} />
        <meshStandardMaterial color="#ffabd9" emissive="#ff8cc1" emissiveIntensity={0.22} roughness={0.32} />
      </mesh>

      <mesh position={[0, 1.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.78, 3.8, 6, 14]} />
        <meshStandardMaterial color="#ffd4b4" emissive="#ffb375" emissiveIntensity={0.18} roughness={0.35} />
      </mesh>
      <mesh position={[0, 4.0, 0]}>
        <sphereGeometry args={[0.78, 22, 22]} />
        <meshStandardMaterial color="#ffd4b4" emissive="#ffb375" emissiveIntensity={0.18} roughness={0.35} />
      </mesh>
      <mesh position={[0, 5.15, 0]}>
        <coneGeometry args={[0.48, 1.15, 7]} />
        <meshStandardMaterial color="#f0ca7a" emissive="#f6db8a" emissiveIntensity={0.22} roughness={0.28} />
      </mesh>

      {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((angle) => (
        <mesh key={`face-orb-${angle}`} position={[Math.cos(angle) * 1.5, 4.0, Math.sin(angle) * 1.5]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshBasicMaterial color="#fff7d8" transparent opacity={0.9} toneMapped={false} />
        </mesh>
      ))}

      {Array.from({ length: 10 }).map((_, index) => {
        const angle = (index / 10) * Math.PI * 2;
        return (
          <mesh key={`creation-orbit-${angle}`} position={[Math.cos(angle) * 5.2, 3 + Math.sin(angle * 1.5), Math.sin(angle) * 5.2]}>
            <sphereGeometry args={[0.17, 14, 14]} />
            <meshBasicMaterial color="#fff1ff" transparent opacity={0.82} toneMapped={false} />
          </mesh>
        );
      })}

      <DeityMarker deity={deity} position={[0, 6.6, 0]} selected={selected} reducedMotion={reducedMotion} onSelect={onSelect} />
    </group>
  );
}

function ShivaMeditationRealm({ deity, selected, reducedMotion, onSelect }: { deity: DeityInfo; selected: boolean; reducedMotion: boolean; onSelect: (id: string) => void; }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) {
      return;
    }

    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.16) * 0.06;
  });

  return (
    <group ref={groupRef} position={deity.position}>
      <pointLight color={deity.colorTheme.accent} intensity={selected ? 30 : 22} distance={64} position={[0, 10, 8]} />
      <Sparkles count={34} scale={[22, 16, 22]} speed={0.1} size={5} color="#b5f7ff" opacity={0.58} />

      {[
        [-7, -3.8, -3],
        [-2.8, -3.4, 4.5],
        [3.2, -3.5, -4.2],
        [7, -3.8, 2.5],
      ].map((position, index) => (
        <mesh key={`mountain-${index}`} position={position as Vec3}>
          <coneGeometry args={[3 + index * 0.5, 8 + index * 1.2, 5]} />
          <meshStandardMaterial color="#17253f" emissive="#214f79" emissiveIntensity={0.12} roughness={0.86} />
        </mesh>
      ))}

      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[4.6, 5.2, 1.8, 32]} />
        <meshStandardMaterial color="#0e162c" emissive="#214f79" emissiveIntensity={0.18} roughness={0.7} />
      </mesh>

      <mesh position={[0, 1.35, 0]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.92, 3.8, 6, 14]} />
        <meshStandardMaterial color="#7cc9ff" emissive="#37a6ff" emissiveIntensity={0.18} roughness={0.42} />
      </mesh>
      <mesh position={[0, 4.0, 0]}>
        <sphereGeometry args={[0.92, 22, 22]} />
        <meshStandardMaterial color="#7cc9ff" emissive="#37a6ff" emissiveIntensity={0.18} roughness={0.42} />
      </mesh>
      <mesh position={[0, 5.35, -0.18]} rotation={[0.12, 0, -0.2]}>
        <torusGeometry args={[0.72, 0.08, 8, 24, Math.PI]} />
        <meshBasicMaterial color="#f8f1cc" transparent opacity={0.85} toneMapped={false} />
      </mesh>
      <mesh position={[0.1, 3.1, 1.5]} rotation={[0.3, 0.1, 0.2]}>
        <capsuleGeometry args={[0.28, 1.8, 4, 10]} />
        <meshStandardMaterial color="#7cc9ff" emissive="#37a6ff" emissiveIntensity={0.16} roughness={0.42} />
      </mesh>
      <mesh position={[-0.1, 3.1, -1.5]} rotation={[0.3, -0.1, -0.2]}>
        <capsuleGeometry args={[0.28, 1.8, 4, 10]} />
        <meshStandardMaterial color="#7cc9ff" emissive="#37a6ff" emissiveIntensity={0.16} roughness={0.42} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 2.2, 0]}>
        <torusGeometry args={[4.8, 0.18, 16, 64]} />
        <meshBasicMaterial color="#7fe7ff" transparent opacity={0.28} toneMapped={false} />
      </mesh>
      <mesh position={[4.4, 1.8, -1.2]}>
        <cylinderGeometry args={[0.08, 0.08, 5.8, 10]} />
        <meshStandardMaterial color="#cfe8ff" emissive="#88caff" emissiveIntensity={0.16} roughness={0.32} />
      </mesh>
      <mesh position={[4.4, 4.7, -1.2]}>
        <coneGeometry args={[0.42, 1.2, 3]} />
        <meshStandardMaterial color="#cfe8ff" emissive="#88caff" emissiveIntensity={0.16} roughness={0.32} />
      </mesh>
      <mesh position={[4.05, 4.0, -1.2]} rotation={[0, 0, 0.6]}>
        <coneGeometry args={[0.32, 1.05, 3]} />
        <meshStandardMaterial color="#cfe8ff" emissive="#88caff" emissiveIntensity={0.16} roughness={0.32} />
      </mesh>
      <mesh position={[4.75, 4.0, -1.2]} rotation={[0, 0, -0.6]}>
        <coneGeometry args={[0.32, 1.05, 3]} />
        <meshStandardMaterial color="#cfe8ff" emissive="#88caff" emissiveIntensity={0.16} roughness={0.32} />
      </mesh>

      <DeityMarker deity={deity} position={[0, 6.8, 0]} selected={selected} reducedMotion={reducedMotion} onSelect={onSelect} />
    </group>
  );
}

function GenericFigure({ accent, aura }: { accent: string; aura: string; }) {
  return (
    <group>
      <mesh position={[0, 1.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.78, 3.5, 6, 14]} />
        <meshStandardMaterial color={accent} emissive={aura} emissiveIntensity={0.16} roughness={0.42} />
      </mesh>
      <mesh position={[0, 3.75, 0]}>
        <sphereGeometry args={[0.82, 20, 20]} />
        <meshStandardMaterial color={accent} emissive={aura} emissiveIntensity={0.16} roughness={0.42} />
      </mesh>
      <mesh position={[0, 4.9, 0]}>
        <coneGeometry args={[0.44, 1.12, 7]} />
        <meshStandardMaterial color="#e8c56f" emissive="#ffe08c" emissiveIntensity={0.2} roughness={0.26} />
      </mesh>
    </group>
  );
}

function RealmDecoration({ style, accent, aura }: { style: RealmStyle; accent: string; aura: string; }) {
  switch (style) {
    case 'lotus':
      return (
        <>
          {Array.from({ length: 10 }).map((_, index) => {
            const angle = (index / 10) * Math.PI * 2;
            return (
              <mesh
                key={`lotus-${angle}`}
                position={[Math.cos(angle) * 4.2, 0.2, Math.sin(angle) * 4.2]}
                rotation={[0, -angle, Math.PI / 2.4]}
              >
                <coneGeometry args={[1.0, 2.9, 4]} />
                <meshStandardMaterial color="#ffb5c4" emissive="#ff95b7" emissiveIntensity={0.14} roughness={0.34} />
              </mesh>
            );
          })}
          {Array.from({ length: 8 }).map((_, index) => {
            const angle = (index / 8) * Math.PI * 2;
            return (
              <mesh key={`coin-${angle}`} position={[Math.cos(angle) * 2.4, 5 + (index % 2) * 0.4, Math.sin(angle) * 2.4]}>
                <sphereGeometry args={[0.16, 12, 12]} />
                <meshBasicMaterial color="#ffe9a5" transparent opacity={0.9} toneMapped={false} />
              </mesh>
            );
          })}
        </>
      );
    case 'wisdom':
      return (
        <>
          <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 2.5, 0]}>
            <torusGeometry args={[4.2, 0.12, 16, 64]} />
            <meshBasicMaterial color="#dfefff" transparent opacity={0.36} toneMapped={false} />
          </mesh>
          <mesh rotation={[0, Math.PI / 2, Math.PI / 2]} position={[0, 2.5, 0]}>
            <torusGeometry args={[4.2, 0.12, 16, 64]} />
            <meshBasicMaterial color="#c0dfff" transparent opacity={0.28} toneMapped={false} />
          </mesh>
          {[-2.6, 0, 2.6].map((x) => (
            <mesh key={`tablet-${x}`} position={[x, -0.2, 0]}>
              <boxGeometry args={[1.1, 2.2, 0.22]} />
              <meshStandardMaterial color="#d6e7ff" emissive="#b8d8ff" emissiveIntensity={0.08} roughness={0.52} />
            </mesh>
          ))}
        </>
      );
    case 'gateway':
      return (
        <>
          <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 2.2, 0]}>
            <torusGeometry args={[4.4, 0.16, 16, 64, Math.PI]} />
            <meshStandardMaterial color="#ffba69" emissive="#ff944d" emissiveIntensity={0.18} roughness={0.34} />
          </mesh>
          {[-1.4, 0, 1.4].map((x, index) => (
            <mesh key={`step-${x}`} position={[x, -1.8 + index * 0.42, 0]}>
              <boxGeometry args={[2.2 + index * 0.7, 0.36, 2.4 + index * 0.5]} />
              <meshStandardMaterial color="#42231a" emissive="#ff7a3f" emissiveIntensity={0.08} roughness={0.7} />
            </mesh>
          ))}
        </>
      );
    case 'wind':
      return (
        <>
          {[-3.8, -1.6, 1.2, 3.5].map((x, index) => (
            <mesh key={`banner-${x}`} position={[x, 1.8 + index * 0.7, -1 + (index % 2) * 2]} rotation={[0.18, 0, 0.12]}>
              <boxGeometry args={[0.18, 3.2, 1.5]} />
              <meshStandardMaterial color="#ffb47f" emissive="#ff7a4d" emissiveIntensity={0.12} roughness={0.42} />
            </mesh>
          ))}
          <mesh position={[0, -0.8, 0]}>
            <coneGeometry args={[2.8, 4.4, 4]} />
            <meshStandardMaterial color="#4a2b22" emissive="#ff7a4d" emissiveIntensity={0.08} roughness={0.72} />
          </mesh>
        </>
      );
    case 'warrior':
      return (
        <>
          {Array.from({ length: 8 }).map((_, index) => {
            const angle = (index / 8) * Math.PI * 2;
            return (
              <mesh key={`spike-${angle}`} position={[Math.cos(angle) * 4.1, 0.5, Math.sin(angle) * 4.1]} rotation={[0, -angle, Math.PI / 2.7]}>
                <coneGeometry args={[0.54, 2.6, 4]} />
                <meshStandardMaterial color="#ff758b" emissive="#ff3d68" emissiveIntensity={0.12} roughness={0.38} />
              </mesh>
            );
          })}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 1.6, 0]}>
            <torusGeometry args={[4.5, 0.18, 16, 64]} />
            <meshBasicMaterial color="#ff9eb1" transparent opacity={0.28} toneMapped={false} />
          </mesh>
        </>
      );
    case 'forest':
      return (
        <>
          {[-3.6, -1.6, 1.2, 3.4].map((x, index) => (
            <group key={`tree-${x}`} position={[x, -0.2, index % 2 === 0 ? -2.6 : 2.4]}>
              <mesh position={[0, 0.9, 0]}>
                <cylinderGeometry args={[0.12, 0.18, 1.8, 10]} />
                <meshStandardMaterial color="#4a2d21" roughness={0.9} />
              </mesh>
              <mesh position={[0, 2.2, 0]}>
                <sphereGeometry args={[1.0, 18, 18]} />
                <meshStandardMaterial color="#6dbd93" emissive="#5cf2ff" emissiveIntensity={0.06} roughness={0.5} />
              </mesh>
            </group>
          ))}
          <mesh position={[2.2, 3.4, 0.7]} rotation={[0.18, 0.22, 1.2]}>
            <cylinderGeometry args={[0.09, 0.09, 3.8, 12]} />
            <meshStandardMaterial color="#f8dc83" emissive="#ffe8a6" emissiveIntensity={0.18} roughness={0.24} />
          </mesh>
          <mesh position={[1.55, 3.4, -0.55]} rotation={[0.1, -0.18, 1.2]}>
            <cylinderGeometry args={[0.09, 0.09, 3.1, 12]} />
            <meshStandardMaterial color="#f8dc83" emissive="#ffe8a6" emissiveIntensity={0.18} roughness={0.24} />
          </mesh>
        </>
      );
    case 'royal':
      return (
        <>
          <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 2.2, 0]}>
            <torusGeometry args={[4.1, 0.12, 16, 64, Math.PI]} />
            <meshStandardMaterial color="#9ec0ff" emissive="#5d8dff" emissiveIntensity={0.16} roughness={0.28} />
          </mesh>
          {[0, 1, 2, 3].map((step) => (
            <mesh key={`bridge-${step}`} position={[0, -1.55 + step * 0.35, -4.2 + step * 1.4]}>
              <boxGeometry args={[4.6 - step * 0.4, 0.22, 1.05]} />
              <meshStandardMaterial color="#223562" emissive="#4b84ff" emissiveIntensity={0.08} roughness={0.64} />
            </mesh>
          ))}
        </>
      );
    case 'goddess':
      return (
        <>
          <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 2.4, -0.4]}>
            <torusGeometry args={[3.8, 0.12, 16, 64, Math.PI * 1.2]} />
            <meshBasicMaterial color="#ffcbdf" transparent opacity={0.34} toneMapped={false} />
          </mesh>
          {Array.from({ length: 6 }).map((_, index) => {
            const angle = (index / 6) * Math.PI * 2;
            return (
              <mesh key={`goddess-petal-${angle}`} position={[Math.cos(angle) * 3.3, 0.2, Math.sin(angle) * 3.3]} rotation={[0, -angle, Math.PI / 2.8]}>
                <coneGeometry args={[0.65, 2.1, 4]} />
                <meshStandardMaterial color="#ffb7da" emissive="#ff84c4" emissiveIntensity={0.12} roughness={0.38} />
              </mesh>
            );
          })}
        </>
      );
    case 'transcendent':
      return (
        <>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 1.7, 0]}>
            <torusGeometry args={[4.2, 0.16, 16, 64]} />
            <meshBasicMaterial color="#a87eff" transparent opacity={0.24} toneMapped={false} />
          </mesh>
          {Array.from({ length: 7 }).map((_, index) => {
            const angle = (index / 7) * Math.PI * 2;
            return (
              <mesh key={`flame-${angle}`} position={[Math.cos(angle) * 3.6, 0.8, Math.sin(angle) * 3.6]} rotation={[0, -angle, Math.PI / 2.5]}>
                <coneGeometry args={[0.42, 1.8, 4]} />
                <meshStandardMaterial color="#c9adff" emissive="#7f52ff" emissiveIntensity={0.12} roughness={0.38} />
              </mesh>
            );
          })}
        </>
      );
    case 'sun':
      return (
        <>
          <mesh position={[0, 2.8, 0]}>
            <sphereGeometry args={[1.8, 24, 24]} />
            <meshBasicMaterial color="#ffd46a" transparent opacity={0.92} toneMapped={false} />
          </mesh>
          {Array.from({ length: 12 }).map((_, index) => {
            const angle = (index / 12) * Math.PI * 2;
            return (
              <mesh key={`ray-${angle}`} position={[Math.cos(angle) * 4.4, 2.8, Math.sin(angle) * 4.4]} rotation={[0, -angle, Math.PI / 2]}>
                <cylinderGeometry args={[0.08, 0.08, 2.4, 8]} />
                <meshBasicMaterial color="#ffd46a" transparent opacity={0.64} toneMapped={false} />
              </mesh>
            );
          })}
        </>
      );
    case 'storm':
      return (
        <>
          {[-2.6, 0, 2.4].map((x, index) => (
            <mesh key={`cloud-${x}`} position={[x, 4.6 + index * 0.3, index % 2 === 0 ? -1.2 : 1.2]}>
              <sphereGeometry args={[1.2 + index * 0.3, 18, 18]} />
              <meshStandardMaterial color="#cce5ff" emissive="#7aaeff" emissiveIntensity={0.12} roughness={0.58} />
            </mesh>
          ))}
          {[-2.4, 0, 2.4].map((x) => (
            <mesh key={`bolt-${x}`} position={[x, 1.6, 0.2]} rotation={[0.2, 0.1, 0.4]}>
              <tetrahedronGeometry args={[0.8, 0]} />
              <meshBasicMaterial color="#eaf6ff" transparent opacity={0.82} toneMapped={false} />
            </mesh>
          ))}
        </>
      );
    case 'spear':
      return (
        <>
          {[0, -1.2, 1.2].map((x, index) => (
            <mesh key={`spear-${x}`} position={[x, 2.4 + index * 0.6, -2.2 + index]}>
              <coneGeometry args={[0.24, 2.2, 5]} />
              <meshStandardMaterial color="#9be0ff" emissive="#4db8ff" emissiveIntensity={0.16} roughness={0.3} />
            </mesh>
          ))}
          {Array.from({ length: 7 }).map((_, index) => {
            const angle = (-Math.PI / 3) + (index / 6) * (Math.PI * 2 / 3);
            return (
              <mesh key={`fan-${angle}`} position={[Math.cos(angle) * 4.3, 1.2, Math.sin(angle) * 4.3]}>
                <sphereGeometry args={[0.26, 14, 14]} />
                <meshBasicMaterial color="#7fd9ff" transparent opacity={0.7} toneMapped={false} />
              </mesh>
            );
          })}
        </>
      );
    default:
      return null;
  }
}

function GenericRealm({ deity, selected, reducedMotion, onSelect }: { deity: DeityInfo; selected: boolean; reducedMotion: boolean; onSelect: (id: string) => void; }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current || reducedMotion) {
      return;
    }

    groupRef.current.rotation.y += delta * 0.17;
    groupRef.current.position.y = deity.position[1] + Math.sin(state.clock.elapsedTime * 0.35 + deity.position[0] * 0.01) * 0.18;
  });

  return (
    <group ref={groupRef} position={deity.position}>
      <pointLight color={deity.colorTheme.accent} intensity={selected ? 24 : 18} distance={42} position={[0, 8, 6]} />
      <Sparkles count={22} scale={[14, 12, 14]} speed={0.1} size={4} color={deity.colorTheme.particle} opacity={0.5} />

      <mesh position={[0, -1.6, 0]}>
        <cylinderGeometry args={[4.6, 5.2, 1.2, 32]} />
        <meshStandardMaterial color="#111a30" emissive={deity.colorTheme.fog} emissiveIntensity={0.14} roughness={0.72} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.8, 0]}>
        <torusGeometry args={[4.7, 0.16, 16, 64]} />
        <meshBasicMaterial color={deity.colorTheme.accent} transparent opacity={0.22} toneMapped={false} />
      </mesh>

      <RealmDecoration style={deity.sceneStyle} accent={deity.colorTheme.accent} aura={deity.colorTheme.aura} />
      <GenericFigure accent={deity.colorTheme.accent} aura={deity.colorTheme.aura} />
      <DeityMarker deity={deity} position={[0, 6.2, 0]} selected={selected} reducedMotion={reducedMotion} onSelect={onSelect} />
    </group>
  );
}

function PortalGate({ realm, active, onTravel }: { realm: DivineRealm; active: boolean; onTravel: (realmId: string) => void; }) {
  const portalPosition = calculatePortalPosition(realm.center);

  return (
    <Float speed={1.1} floatIntensity={0.8} rotationIntensity={0.1} position={portalPosition}>
      <group>
        <mesh
          onClick={(event) => {
            event.stopPropagation();
            onTravel(realm.id);
          }}
        >
          <torusGeometry args={[3.2, 0.14, 18, 72]} />
          <meshBasicMaterial color={realm.accent} transparent opacity={active ? 0.85 : 0.48} toneMapped={false} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.1, 2.45, 48]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={active ? 0.22 : 0.08} toneMapped={false} />
        </mesh>
        <Html position={[0, 4.2, 0]} center>
          <button
            type="button"
            className="glass-panel pointer-events-auto rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-white"
            style={{ borderColor: realm.accent }}
            onClick={() => onTravel(realm.id)}
          >
            {realm.name}
          </button>
        </Html>
      </group>
    </Float>
  );
}

export function MajorRealms({
  deities,
  realms,
  selectedDeityId,
  activeRealmId,
  reducedMotion,
  onSelectDeity,
  onTravelToRealm,
}: MajorRealmsProps) {
  const deityMap = useMemo(
    () => Object.fromEntries(deities.map((deity) => [deity.id, deity])) as Record<string, DeityInfo>,
    [deities],
  );

  const featuredPortalRealms = useMemo(
    () =>
      realms.filter(
        (realm) =>
          deityMap[realm.primaryDeityId]?.featured && realm.id !== 'cosmic-ocean' && realm.id !== 'creation-lotus',
      ),
    [deityMap, realms],
  );

  const vishnu = deityMap.vishnu;
  const brahma = deityMap.brahma;
  const shiva = deityMap.shiva;

  const genericDeities = deities.filter((deity) => !['vishnu', 'brahma', 'shiva'].includes(deity.id));

  return (
    <group>
      <VishnuOceanRealm deity={vishnu} selected={selectedDeityId === 'vishnu'} reducedMotion={reducedMotion} onSelect={onSelectDeity} />
      <CreationLotusRealm deity={brahma} selected={selectedDeityId === 'brahma'} reducedMotion={reducedMotion} onSelect={onSelectDeity} />
      <ShivaMeditationRealm deity={shiva} selected={selectedDeityId === 'shiva'} reducedMotion={reducedMotion} onSelect={onSelectDeity} />

      {genericDeities.map((deity) => (
        <GenericRealm
          key={deity.id}
          deity={deity}
          selected={selectedDeityId === deity.id}
          reducedMotion={reducedMotion}
          onSelect={onSelectDeity}
        />
      ))}

      {featuredPortalRealms.map((realm) => (
        <PortalGate key={realm.id} realm={realm} active={activeRealmId === realm.id} onTravel={onTravelToRealm} />
      ))}
    </group>
  );
}
