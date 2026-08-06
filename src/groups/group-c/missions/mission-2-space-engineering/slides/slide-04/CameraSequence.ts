import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';

export function useCameraSequenceSlide04(playing: boolean) {
  const { camera } = useThree();

  useEffect(() => {
    if (!playing) return;

    camera.position.set(0, 1, 4);

    const tl = gsap.timeline({
      repeat: -1,
      yoyo: true,
      onUpdate: () => {
        camera.lookAt(0, camera.position.y + 2, 0);
      },
    });

    tl.to(camera.position, {
      x: 0,
      y: 9,
      z: 2,
      duration: 1.8,
      ease: 'power2.inOut',
    }).to(camera.position, {
      x: 0,
      y: 1,
      z: 4,
      duration: 1.8,
      ease: 'power2.inOut',
    });

    return () => {
      tl.kill();
    };
  }, [playing, camera]);
}
