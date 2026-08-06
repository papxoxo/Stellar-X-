import React, { useMemo } from 'react';
import * as THREE from 'three';

interface Props {
  glowColor?: string;
  density?: number;
}

export const ProceduralNebula: React.FC<Props> = ({ glowColor = '#0284c7', density = 0.5 }) => {
  const [positions, colors] = useMemo(() => {
    const count = Math.floor(600 * density);
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const baseColor = new THREE.Color(glowColor);

    for (let i = 0; i < count; i++) {
      const radius = 120 + Math.random() * 200;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.6;

      pos[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      pos[i * 3 + 1] = radius * Math.sin(phi);
      pos[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);

      col[i * 3] = baseColor.r * (0.6 + Math.random() * 0.4);
      col[i * 3 + 1] = baseColor.g * (0.6 + Math.random() * 0.4);
      col[i * 3 + 2] = baseColor.b * (0.6 + Math.random() * 0.4);
    }

    return [pos, col];
  }, [glowColor, density]);

  return (
    <points name="procedural-nebula">
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={18}
        vertexColors
        transparent
        opacity={0.25}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export default ProceduralNebula;
