import { useEffect, useRef } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';

export function useCameraSequence(playing: boolean, onSequenceComplete?: () => void) {
  const { camera } = useThree();
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  
  const lookAtTarget = useRef(new THREE.Vector3(0, 0, 0));
  
  useFrame(() => {
    camera.lookAt(lookAtTarget.current);
  });

  useEffect(() => {
    if (!playing) return;

    // Reset camera to initial position
    camera.position.set(0, 6, 12); // Slightly above Earth
    lookAtTarget.current.set(0, 1.5, 2); // Earth Center

    const tl = gsap.timeline({
      onComplete: () => {
        if (onSequenceComplete) onSequenceComplete();
      }
    });
    timelineRef.current = tl;

    // 1. Opening (0-3s) - Dolly inward
    tl.to(camera.position, {
      x: 0,
      y: 3,
      z: 7,
      duration: 3,
      ease: 'power2.inOut'
    }, 0);

    // 2. Exploration (3-8s) - Slow orbital movement revealing Ship, Aircraft, Constellation
    tl.to(camera.position, {
      x: 6,
      y: 4,
      z: 10,
      duration: 5,
      ease: 'sine.inOut'
    }, 3);
    tl.to(lookAtTarget.current, {
      x: 2,
      y: 1.5,
      z: 3,
      duration: 5,
      ease: 'sine.inOut'
    }, 3);

    // 3. Idle Loop (8s+) - Slow orbital drift with breathing movement
    tl.to(camera.position, {
      x: 4,
      y: 5,
      z: 12,
      duration: 20,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1
    }, 8);
    tl.to(lookAtTarget.current, {
      x: 0,
      y: 1.5,
      z: 2,
      duration: 20,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1
    }, 8);

    return () => {
      tl.kill();
    };
  }, [playing, camera, onSequenceComplete]);

  return null;
}
