'use client';

import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { Vec3 } from '@/types/deity';

interface ExplorerRigProps {
  cameraPosition: Vec3;
  target: Vec3;
  reducedMotion: boolean;
  onMoveStart?: () => void;
}

export function ExplorerRig({ cameraPosition, target, reducedMotion, onMoveStart }: ExplorerRigProps) {
  const controlsRef = useRef<any>(null);
  const travelingRef = useRef(true);
  const movementRef = useRef({ forward: false, backward: false });
  const velocityRef = useRef(0);
  const { camera } = useThree();

  const desiredCamera = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const forwardVector = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    desiredCamera.set(...cameraPosition);
    desiredTarget.set(...target);
    travelingRef.current = true;
  }, [cameraPosition, desiredCamera, desiredTarget, target]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'w' || event.key === 'ArrowUp') {
        if (!movementRef.current.forward) {
          onMoveStart?.();
        }
        movementRef.current.forward = true;
      }

      if (event.key === 's' || event.key === 'ArrowDown') {
        if (!movementRef.current.backward) {
          onMoveStart?.();
        }
        movementRef.current.backward = true;
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.key === 'w' || event.key === 'ArrowUp') {
        movementRef.current.forward = false;
      }

      if (event.key === 's' || event.key === 'ArrowDown') {
        movementRef.current.backward = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [onMoveStart]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;

    if (!controls) {
      return;
    }

    const clampedDelta = Math.min(delta, 0.05);

    if (travelingRef.current) {
      const alpha = reducedMotion ? 0.18 : 1 - Math.exp(-clampedDelta * 1.6);

      camera.position.lerp(desiredCamera, alpha);
      controls.target.lerp(desiredTarget, alpha);
      controls.update();

      const reachedDestination =
        camera.position.distanceTo(desiredCamera) < 0.06 && controls.target.distanceTo(desiredTarget) < 0.06;

      if (reachedDestination) {
        travelingRef.current = false;
      }
    }

    const directionScalar = (movementRef.current.forward ? 1 : 0) + (movementRef.current.backward ? -1 : 0);
    const targetVelocity = directionScalar * 18;

    velocityRef.current = THREE.MathUtils.lerp(
      velocityRef.current,
      targetVelocity,
      1 - Math.exp(-clampedDelta * 5),
    );

    if (Math.abs(velocityRef.current) > 0.05) {
      camera.getWorldDirection(forwardVector);
      camera.position.addScaledVector(forwardVector, velocityRef.current * clampedDelta);
      controls.target.addScaledVector(forwardVector, velocityRef.current * clampedDelta);
      controls.update();
      travelingRef.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.05}
      rotateSpeed={0.42}
      zoomSpeed={0.55}
      minDistance={10}
      maxDistance={140}
      minPolarAngle={0.28}
      maxPolarAngle={Math.PI / 1.58}
    />
  );
}
