import { useFrame, useThree } from '@react-three/fiber';

export function useCameraSequenceSlide06(playing: boolean) {
  const { camera } = useThree();

  useFrame((state) => {
    if (!playing) return;
    const t = state.clock.getElapsedTime();
    camera.position.x = Math.sin(t * 0.08) * 16;
    camera.position.z = Math.cos(t * 0.08) * 16;
    camera.position.y = 3;
    camera.lookAt(0, 0, 0);
  });
}
