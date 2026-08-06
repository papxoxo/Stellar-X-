import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { dataTunnelVertexShader, dataTunnelFragmentShader } from '../scene';

export function DataStreamScene() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const count = 400;

  const { geometry } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const size = new Float32Array(count);
    const offset = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const radius = 0.5 + Math.random() * 2.5;
      const angle = Math.random() * Math.PI * 2;
      const height = (Math.random() - 0.5) * 20;

      pos[i * 3] = radius * Math.cos(angle);
      pos[i * 3 + 1] = height;
      pos[i * 3 + 2] = radius * Math.sin(angle);

      size[i] = 3 + Math.random() * 5;
      offset[i] = Math.random();
    }

    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(size, 1));
    geo.setAttribute('offset', new THREE.BufferAttribute(offset, 1));
    return { geometry: geo };
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: dataTunnelVertexShader,
        fragmentShader: dataTunnelFragmentShader,
        uniforms: { time: { value: 0 } },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  useFrame((state) => {
    if (matRef.current) matRef.current.uniforms.time.value = state.clock.getElapsedTime();
  });

  return (
    <points geometry={geometry}>
      <primitive object={material} ref={matRef} attach="material" />
    </points>
  );
}
