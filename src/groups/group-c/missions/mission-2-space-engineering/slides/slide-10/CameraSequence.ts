import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';

export function useCameraSequenceSlide10(playing: boolean) {
  const { camera } = useThree();

  useEffect(() => {
    if (!playing) return;
    camera.position.set(0, 1, 12);
    gsap.to(camera.position, {
      x: 0,
      y: 3,
      z: 18,
      duration: 6,
      ease: 'power2.inOut',
      onUpdate: () => {
        camera.lookAt(0, 0, 0);
      },
    });
  }, [playing, camera]);
}
