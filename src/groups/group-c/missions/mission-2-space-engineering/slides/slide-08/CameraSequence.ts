import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';

export function useCameraSequenceSlide08(playing: boolean, mode: 'giant' | 'constellation' | 'split') {
  const { camera } = useThree();

  useEffect(() => {
    if (!playing) return;

    let targetPos: [number, number, number] = [0, 3, 13];
    if (mode === 'giant') targetPos = [-4, 2, 10];
    else if (mode === 'constellation') targetPos = [4, 2, 10];

    gsap.to(camera.position, {
      x: targetPos[0],
      y: targetPos[1],
      z: targetPos[2],
      duration: 2,
      ease: 'power2.inOut',
      onUpdate: () => {
        camera.lookAt(0, 1, 0);
      },
    });
  }, [playing, mode, camera]);
}
