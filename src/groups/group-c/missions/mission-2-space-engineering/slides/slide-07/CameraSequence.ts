import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';

export function useCameraSequenceSlide07(playing: boolean, failed: boolean) {
  const { camera } = useThree();

  useEffect(() => {
    if (!playing) return;

    const targetPos = failed ? [1.5, 3.5, 9] : [0, 3, 12];

    gsap.to(camera.position, {
      x: targetPos[0],
      y: targetPos[1],
      z: targetPos[2],
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => {
        camera.lookAt(0, 2.5, 0);
      },
    });
  }, [playing, failed, camera]);
}
