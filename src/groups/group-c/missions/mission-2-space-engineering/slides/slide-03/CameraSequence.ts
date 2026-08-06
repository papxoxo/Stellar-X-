import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';

export function useCameraSequenceSlide03(playing: boolean) {
  const { camera } = useThree();

  useEffect(() => {
    if (!playing) return;

    camera.position.set(0, 3, 10);

    gsap.to(camera.position, {
      x: 0,
      y: 6,
      z: 22,
      duration: 5,
      ease: 'power2.inOut',
      onUpdate: () => {
        camera.lookAt(0, 2, 0);
      },
    });
  }, [playing, camera]);
}
