import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { SLIDE_01_CAMERA } from './beats';

/**
 * Slide 01 camera choreography.
 *
 * Two behaviours the spec insists on:
 *   1. During 'satellite-enters' the camera *follows* STELLAR-1 with a soft lag
 *      rather than cutting to it — a damped look-at roughly 0.4 s behind.
 *   2. The camera is never completely stationary. Even while a beat holds for
 *      the trainer, a slow sinusoidal drift continues.
 */
export function useSlide01Camera(
  beatId: string,
  satellitePosition: React.RefObject<THREE.Vector3>
) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 0));
  const lagTarget = useRef(new THREE.Vector3(0, 0, 0));
  const driftSeed = useRef(Math.random() * 100);
  const basePos = useRef(new THREE.Vector3(0, 2.2, 17));
  const following = useRef(false);

  useEffect(() => {
    const key = SLIDE_01_CAMERA[beatId];
    if (!key) return;

    following.current = beatId === 'satellite-enters';

    basePos.current.set(...key.position);

    gsap.to(camera.position, {
      x: key.position[0],
      y: key.position[1],
      z: key.position[2],
      duration: key.duration,
      ease: 'power2.inOut',
      overwrite: 'auto',
    });

    gsap.to(target.current, {
      x: key.target[0],
      y: key.target[1],
      z: key.target[2],
      duration: key.duration,
      ease: 'power2.inOut',
      overwrite: 'auto',
    });
  }, [beatId, camera]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Breathing drift — the camera is never fully static
    const drift = new THREE.Vector3(
      Math.sin(t * 0.42 + driftSeed.current) * 0.16,
      Math.cos(t * 0.31 + driftSeed.current) * 0.11,
      Math.sin(t * 0.24 + driftSeed.current) * 0.13
    );
    camera.position.add(drift.multiplyScalar(delta));

    // Soft-lag follow while the satellite crosses frame
    if (following.current && satellitePosition.current) {
      lagTarget.current.lerp(satellitePosition.current, delta * 2.4);
      camera.lookAt(lagTarget.current);
    } else {
      lagTarget.current.lerp(target.current, delta * 3.0);
      camera.lookAt(lagTarget.current);
    }
  });
}
