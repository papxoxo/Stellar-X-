import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';

export function useCameraSequenceSlide05(playing: boolean, stage: number) {
  const { camera } = useThree();

  useEffect(() => {
    if (!playing) return;

    let targetPos: [number, number, number] = [0, 1, 6];
    if (stage === 0) targetPos = [0, 6, 8];
    else if (stage === 1) targetPos = [2, 5, 5];
    else targetPos = [0, 4.8, 6];

    gsap.to(camera.position, {
      x: targetPos[0],
      y: targetPos[1],
      z: targetPos[2],
      duration: 3,
      ease: 'power2.inOut',
      onUpdate: () => {
        camera.lookAt(0, 4.5, 0);
      },
    });
  }, [playing, stage, camera]);
}
