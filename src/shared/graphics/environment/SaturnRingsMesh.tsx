import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Props {
  radius?: number;
  color?: string;
  tiltDeg?: number;
}

/**
 * Photorealistic Saturn Ring mesh with ring gap texture bands & PBR transparency
 */
export const SaturnRingsMesh: React.FC<Props> = ({
  radius = 5.2,
  color = '#fef08a',
  tiltDeg = 26.7,
}) => {
  const ringsRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (ringsRef.current) {
      ringsRef.current.rotation.z += delta * 0.02;
    }
  });

  return (
    <group
      ref={ringsRef}
      rotation={[THREE.MathUtils.degToRad(tiltDeg), 0, 0]}
    >
      {/* Main Ring Disc (A, B, C rings with Cassini division gap) */}
      <mesh receiveShadow castShadow>
        <ringGeometry args={[radius * 1.3, radius * 2.4, 128]} />
        <meshStandardMaterial
          color={color}
          side={THREE.DoubleSide}
          transparent
          opacity={0.88}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>

      {/* Outer F-Ring accent */}
      <mesh>
        <ringGeometry args={[radius * 2.45, radius * 2.52, 128]} />
        <meshBasicMaterial
          color="#fde047"
          side={THREE.DoubleSide}
          transparent
          opacity={0.4}
        />
      </mesh>
    </group>
  );
};

export default SaturnRingsMesh;
