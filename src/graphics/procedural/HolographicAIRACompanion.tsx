import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Props {
  position?: [number, number, number];
  scale?: number;
}

export const HolographicAIRACompanion: React.FC<Props> = ({
  position = [6, 2, 5],
  scale = 1,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Floating ambient bobbing & tilt
      groupRef.current.position.y = position[1] + Math.sin(t * 1.8) * 0.25;
      groupRef.current.rotation.y += delta * 0.5;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x = t * 1.2;
      ringRef.current.rotation.z = t * 0.8;
    }

    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 4) * 0.08;
      coreRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  return (
    <group ref={groupRef} position={position} scale={[scale, scale, scale]} name="holographic-aira">
      {/* Central Holographic Core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={2.5}
          roughness={0.1}
          wireframe
        />
      </mesh>

      {/* Inner Energy Sphere */}
      <mesh>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>

      {/* Rotating Hologram Gyro Rings */}
      <mesh ref={ringRef}>
        <torusGeometry args={[0.85, 0.03, 16, 64]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.7} />
      </mesh>

      <mesh rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.05, 0.02, 16, 64]} />
        <meshBasicMaterial color="#0284c7" transparent opacity={0.5} />
      </mesh>

      {/* Hologram Light Emission */}
      <pointLight color="#00d4ff" intensity={3} distance={6} />
    </group>
  );
};

export default HolographicAIRACompanion;
