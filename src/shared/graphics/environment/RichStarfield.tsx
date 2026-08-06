import React, { useMemo } from 'react';
import * as THREE from 'three';

/**
 * High-performance, multi-layered deep space starfield with size attenuation,
 * color variation (O-B-A-F-G-K-M star classes), and subtle depth layering.
 */
export const RichStarfield: React.FC<{ count?: number; radius?: number }> = ({
  count = 6000,
  radius = 600,
}) => {
  const [positions, colors, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const siz = new Float32Array(count);

    // Stellar spectral classification color palette
    const spectralPalette = [
      new THREE.Color('#9bb0ff'), // O/B Blue giant
      new THREE.Color('#aabfff'), // A White-Blue
      new THREE.Color('#cad8ff'), // F White
      new THREE.Color('#fff4ea'), // G Yellow (Sun-like)
      new THREE.Color('#ffd2a1'), // K Orange
      new THREE.Color('#ffcc6f'), // M Red dwarf
    ];

    for (let i = 0; i < count; i++) {
      // Golden ratio sphere distribution
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = radius + (Math.random() - 0.5) * 120;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      // Pick star color from spectral classes
      const randColor = spectralPalette[Math.floor(Math.random() * spectralPalette.length)];
      col[i * 3] = randColor.r;
      col[i * 3 + 1] = randColor.g;
      col[i * 3 + 2] = randColor.b;

      // Variable size distribution: mostly tiny background stars, few prominent beacons
      const isBrightBeacon = Math.random() > 0.96;
      siz[i] = isBrightBeacon ? 3.5 + Math.random() * 3.0 : 1.0 + Math.random() * 1.5;
    }

    return [pos, col, siz];
  }, [count, radius]);

  return (
    <points name="rich-starfield">
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={2.2}
        vertexColors
        transparent
        opacity={0.92}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
};

export default RichStarfield;
