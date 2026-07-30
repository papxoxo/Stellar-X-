import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Props {
  intensity?: number;
  radius?: number;
}

export const ProceduralAurora: React.FC<Props> = ({ intensity = 0.8, radius = 4.65 }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.02;
    }
  });

  if (intensity <= 0) return null;

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <cylinderGeometry args={[radius, radius * 0.98, 1.2, 32, 1, true]} />
      <meshBasicMaterial
        color="#22c55e"
        side={THREE.DoubleSide}
        transparent
        opacity={0.35 * intensity}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
};

export default ProceduralAurora;
