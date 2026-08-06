import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';

export function useCameraSequenceSlide02(playing: boolean, systemIndex: number) {
  const { camera } = useThree();

  useEffect(() => {
    if (!playing) return;

    const targetPositions: [number, number, number][] = [
      [0, 2, 14],   // Overview
      [-4, 3, 11],  // Fibre focus
      [4, 2, 11],   // Mobile tower focus
      [0, 6, 12],   // Satellite beam focus
    ];

    const pos = targetPositions[systemIndex] || targetPositions[0];

    gsap.to(camera.position, {
      x: pos[0],
      y: pos[1],
      z: pos[2],
      duration: 2.2,
      ease: 'power2.inOut',
      onUpdate: () => {
        camera.lookAt(0, 0, 0);
      },
    });
  }, [playing, systemIndex, camera]);
}
