import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

/**
 * The Moon, from NASA LRO imagery.
 *
 *   color.jpg   LROC colour-corrected global mosaic
 *   height.jpg  LOLA digital elevation model, used for displacement
 *
 * Scale is deliberately not accurate — readability wins over realism when the
 * Moon and a satellite must share one frame, and the trainer script says so
 * out loud rather than pretending otherwise.
 */

export const MOON_TEXTURES = {
  color: '/textures/moon/color.jpg',
  height: '/textures/moon/height.jpg',
} as const;

export interface MoonProps {
  radius?: number;
  position?: [number, number, number];
  /** Rotation rate in rad/s. */
  rotationSpeed?: number;
  /** Radius of the orbital path around the parent body. 0 disables orbiting. */
  orbitRadius?: number;
  /** Orbital angular rate in rad/s. */
  orbitSpeed?: number;
  /** Manual orbit phase override (radians). Use for scripted beats. */
  orbitPhase?: number;
  onClick?: (e: THREE.Event) => void;
  onPointerOver?: () => void;
  onPointerOut?: () => void;
}

export function Moon({
  radius = 1,
  position = [0, 0, 0],
  rotationSpeed = 0.006,
  orbitRadius = 0,
  orbitSpeed = 0.08,
  orbitPhase,
  onClick,
  onPointerOver,
  onPointerOut,
}: MoonProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);

  const [colorMap, heightMap] = useTexture([MOON_TEXTURES.color, MOON_TEXTURES.height]);

  useEffect(() => {
    colorMap.colorSpace = THREE.SRGBColorSpace;
    heightMap.colorSpace = THREE.NoColorSpace;
    [colorMap, heightMap].forEach((t) => {
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.ClampToEdgeWrapping;
      t.anisotropy = 8;
      t.needsUpdate = true;
    });
  }, [colorMap, heightMap]);

  const geometry = useMemo(() => new THREE.SphereGeometry(radius, 96, 48), [radius]);

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: colorMap,
        // Displacement gives real crater relief at the terminator; bump alone
        // flattens out once the camera gets close.
        displacementMap: heightMap,
        displacementScale: radius * 0.035,
        displacementBias: -radius * 0.017,
        bumpMap: heightMap,
        bumpScale: 6,
        roughness: 0.95,
        metalness: 0.0,
        envMapIntensity: 0.35,
      }),
    [colorMap, heightMap, radius]
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (meshRef.current) {
      meshRef.current.rotation.y = t * rotationSpeed;
    }

    if (groupRef.current && orbitRadius > 0) {
      const phase = orbitPhase !== undefined ? orbitPhase : t * orbitSpeed;
      groupRef.current.position.x = position[0] + Math.cos(phase) * orbitRadius;
      groupRef.current.position.z = position[2] + Math.sin(phase) * orbitRadius;
      groupRef.current.position.y = position[1] + Math.sin(phase * 0.5) * orbitRadius * 0.12;
    }
  });

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return (
    <group ref={groupRef} position={position}>
      <mesh
        ref={meshRef}
        geometry={geometry}
        material={material}
        castShadow
        receiveShadow
        onClick={onClick}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = onClick ? 'pointer' : 'auto';
          onPointerOver?.();
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
          onPointerOut?.();
        }}
      />
    </group>
  );
}

export default Moon;
