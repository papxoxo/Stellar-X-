import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';

export function useCameraSequenceSlide09(playing: boolean, activePin: number) {
  const { camera } = useThree();

  useEffect(() => {
    if (!playing) return;

    const pinCamPositions: [number, number, number][] = [
      [0, 2, 14],  // Global view
      [-2, 3, 10], // Mountain Village
      [4, 0, 10],  // Mid-Pacific Ship
      [0, 4, 10],  // Airplane 35,000 ft
      [0, -5, 10], // Antarctic Base
    ];

    const pos = pinCamPositions[activePin] || pinCamPositions[0];

    gsap.to(camera.position, {
      x: pos[0],
      y: pos[1],
      z: pos[2],
      duration: 2,
      ease: 'power2.inOut',
      onUpdate: () => {
        camera.lookAt(0, 0, 0);
      },
    });
  }, [playing, activePin, camera]);
}
