import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { AtmosphereShader } from '../shaders/AtmosphereShader';

interface Props {
  radius?: number;
  rotationSpeed?: number;
}

export const ModularEarth: React.FC<Props> = ({ radius = 5, rotationSpeed = 0.0005 }) => {
  const earthRef = useRef<THREE.Group>(null);
  const cloudRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * rotationSpeed * 10;
    }
    if (cloudRef.current) {
      cloudRef.current.rotation.y += delta * rotationSpeed * 13;
    }
  });

  return (
    <group ref={earthRef} name="earth">
      {/* Base Earth Body */}
      <mesh receiveShadow castShadow>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshStandardMaterial
          color="#1e3a8a"
          roughness={0.7}
          metalness={0.1}
          emissive="#030712"
        />
      </mesh>

      {/* Continents overlay */}
      <mesh>
        <sphereGeometry args={[radius * 1.002, 64, 64]} />
        <meshStandardMaterial
          color="#15803d"
          roughness={0.8}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Independent Clouds Layer */}
      <mesh ref={cloudRef}>
        <sphereGeometry args={[radius * 1.015, 64, 64]} />
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Rayleigh Atmosphere Shell */}
      <mesh>
        <sphereGeometry args={[radius * 1.12, 64, 64]} />
        <shaderMaterial
          attach="material"
          {...AtmosphereShader}
          transparent
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
};

export default ModularEarth;
