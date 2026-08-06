import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, useTexture } from '@react-three/drei';
import * as THREE from 'three';

// ----------------------------------------------------
// 1. Exact User Space Image Backdrop with Camera Drift
// ----------------------------------------------------
const SpaceArtworkBackdrop: React.FC = () => {
  const texture = useTexture('/space-bg.jpg');
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      // Gentle zero-g floating parallax motion for the artwork
      meshRef.current.position.x = Math.sin(t * 0.3) * 0.4;
      meshRef.current.position.y = Math.cos(t * 0.25) * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -30]}>
      <planeGeometry args={[96, 54]} />
      <meshBasicMaterial map={texture} depthWrite={false} />
    </mesh>
  );
};

// ----------------------------------------------------
// 2. Subtle Twinkling Star Particle Overlay
// ----------------------------------------------------
const TwinklingStarField: React.FC = () => {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 180;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 35;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15 - 10;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (particlesRef.current) {
      const mat = particlesRef.current.material as THREE.PointsMaterial;
      mat.opacity = Math.sin(t * 1.5) * 0.2 + 0.75;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.25} color="#ffffff" transparent opacity={0.8} />
    </points>
  );
};

// ----------------------------------------------------
// 3. Single 3D Comet Unit (Upper-Right to Bottom-Left)
// ----------------------------------------------------
interface SingleCometProps {
  spawnAngle: number;
  initialX: number;
  initialY: number;
  initialZ: number;
  speed: number;
  tailLength: number;
}

const Single3DComet: React.FC<SingleCometProps> = ({
  spawnAngle,
  initialX,
  initialY,
  initialZ,
  speed,
  tailLength,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const posRef = useRef({ x: initialX, y: initialY, z: initialZ });

  // Velocity vector direction (strictly down-left from upper-right to bottom-left)
  const dirX = Math.cos(spawnAngle);
  const dirY = Math.sin(spawnAngle);

  // Group rotation: local +X points along velocity vector (dirX, dirY)
  const rotationZ = Math.atan2(dirY, dirX);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    // Advance head position forward along velocity vector (upper-right -> bottom-left)
    posRef.current.x += dirX * speed * delta;
    posRef.current.y += dirY * speed * delta;

    // Respawn cleanly in the upper-right off-screen zone when exiting bottom-left
    if (posRef.current.x < -36 || posRef.current.y < -24) {
      posRef.current.x = 22 + Math.random() * 20;
      posRef.current.y = 16 + Math.random() * 16;
    }

    groupRef.current.position.set(posRef.current.x, posRef.current.y, posRef.current.z);
  });

  return (
    <group ref={groupRef} position={[initialX, initialY, initialZ]} rotation={[0, 0, rotationZ]}>
      {/* 
        LOCAL SPACE GEOMETRY:
        Origin [0, 0, 0] = Bright Leading Nucleus Head (Leading the motion towards local +X)
        Local -X = Trailing direction extending behind head towards upper-right
      */}

      {/* 1. BRIGHT LEADING NUCLEUS HEAD (Always leading at local [0,0,0]) */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* 2. GLOWING BLOOM HALO AROUND HEAD */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.75} depthWrite={false} />
      </mesh>

      {/* 3. TRAILING EXPANDING TAIL STREAM (Extends behind head along local -X) */}
      <mesh position={[-tailLength / 2, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.5, tailLength, 16]} />
        <meshBasicMaterial
          color="#00d4ff"
          transparent
          opacity={0.45}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
};

// ----------------------------------------------------
// 4. Realistic 3D Meteor Comet Array
// ----------------------------------------------------
const Realistic3DCometArray: React.FC = () => {
  const cometsData = useMemo(() => {
    return Array.from({ length: 6 }).map((_, i) => ({
      id: i,
      // Angles strictly in 3rd quadrant (215° - 230°) for upper-right to bottom-left motion
      spawnAngle: (Math.PI / 180) * (215 + (i % 3) * 7),
      initialX: 18 + i * 7,
      initialY: 14 + i * 4,
      initialZ: -2 - i * 2,
      speed: 15 + (i % 3) * 3.5,
      tailLength: 5.5 + (i % 3) * 1.5,
    }));
  }, []);

  return (
    <group>
      {cometsData.map((c) => (
        <Single3DComet key={c.id} {...c} />
      ))}
    </group>
  );
};

// ----------------------------------------------------
// MAIN COMPONENT EXPORT
// ----------------------------------------------------
export const ImageInspired3DSpaceEnvironment: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-slate-950">
      <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: false }}>
        <PerspectiveCamera makeDefault position={[0, 0, 20]} fov={50} />

        {/* Ambient Lighting */}
        <ambientLight intensity={1.0} />

        {/* Exact User Artwork Backdrop */}
        <SpaceArtworkBackdrop />

        {/* Subtle Ambient Particle Overlays */}
        <TwinklingStarField />
        <Realistic3DCometArray />
      </Canvas>

      {/* Dark Vignette Overlay for 100% UI Contrast & Legibility */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(5,5,16,0.1) 0%, rgba(5,5,16,0.45) 70%, rgba(3,3,12,0.8) 100%)',
        }}
      />
    </div>
  );
};

export default ImageInspired3DSpaceEnvironment;
