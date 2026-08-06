import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sunriseVertexShader, sunriseFragmentShader } from '../scene';

export function ReflectionScene() {
  const sunriseMatRef = useRef<THREE.ShaderMaterial>(null);

  const sunriseMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: sunriseVertexShader,
        fragmentShader: sunriseFragmentShader,
        uniforms: { time: { value: 0 } },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  useFrame((state) => {
    if (sunriseMatRef.current) sunriseMatRef.current.uniforms.time.value = state.clock.getElapsedTime();
  });

  return (
    <group>
      {/* Sunrise Atmosphere Glow Rim */}
      <mesh scale={[1.08, 1.08, 1.08]}>
        <sphereGeometry args={[4, 64, 32]} />
        <primitive object={sunriseMaterial} ref={sunriseMatRef} attach="material" />
      </mesh>
    </group>
  );
}
