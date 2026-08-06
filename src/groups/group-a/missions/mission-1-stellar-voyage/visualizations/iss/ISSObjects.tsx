import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PhysicsController } from '../../../../../../engine/PhysicsController';

interface Props {
  orbitRadiusX?: number;
  orbitRadiusY?: number;
  inclinationDeg?: number;
  angleRad?: number;
  inShadow?: boolean;
  onClick?: () => void;
}

export const ISSObjects: React.FC<Props> = ({
  orbitRadiusX = 9.5,
  orbitRadiusY = 9.5,
  inclinationDeg = 51.6,
  angleRad = 0,
  inShadow = false,
  onClick,
}) => {
  const groupRef = useRef<THREE.Group>(null);

  const pos = PhysicsController.calculateOrbitalPosition({
    radiusX: orbitRadiusX,
    radiusY: orbitRadiusY,
    inclinationDeg,
    angleRad,
  });

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.position.copy(pos);
      groupRef.current.lookAt(0, 0, 0);
    }
  });

  return (
    <group
      ref={groupRef}
      name="iss"
      onClick={(e) => {
        e.stopPropagation();
        if (onClick) onClick();
      }}
    >
      {/* Central Module Trunk */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.3, 1.6, 16]} />
        <meshStandardMaterial
          color={inShadow ? '#334155' : '#f8fafc'}
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>

      {/* Solar Panel Truss */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[3.6, 0.1, 0.15]} />
        <meshStandardMaterial color="#475569" metalness={0.9} />
      </mesh>

      {/* Solar Panel Wing Left */}
      <mesh position={[-1.8, 0, 0]}>
        <boxGeometry args={[1.5, 0.04, 0.8]} />
        <meshStandardMaterial
          color={inShadow ? '#0f172a' : '#0284c7'}
          emissive={inShadow ? '#000000' : '#0369a1'}
          emissiveIntensity={0.4}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* Solar Panel Wing Right */}
      <mesh position={[1.8, 0, 0]}>
        <boxGeometry args={[1.5, 0.04, 0.8]} />
        <meshStandardMaterial
          color={inShadow ? '#0f172a' : '#0284c7'}
          emissive={inShadow ? '#000000' : '#0369a1'}
          emissiveIntensity={0.4}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* Station Beacon Light */}
      <pointLight
        color={inShadow ? '#f97316' : '#00d4ff'}
        intensity={inShadow ? 2 : 0.5}
        distance={3}
      />
    </group>
  );
};

export default ISSObjects;
