import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function SplitComparisonScene() {
  const giantSatRef = useRef<THREE.Group>(null);
  const swarmRef = useRef<THREE.Group>(null);

  const swarmPoints = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 40; i++) {
      pts.push(
        new THREE.Vector3(
          3.5 + (Math.random() - 0.5) * 3,
          (Math.random() - 0.5) * 3,
          (Math.random() - 0.5) * 3
        )
      );
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    return geo;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (giantSatRef.current) giantSatRef.current.rotation.y = t * 0.2;
    if (swarmRef.current) swarmRef.current.rotation.y = t * 0.1;
  });

  return (
    <group position={[0, 1, 0]}>
      {/* Left side: One Giant Satellite */}
      <group ref={giantSatRef} position={[-4, 1, 0]}>
        <mesh>
          <boxGeometry args={[1.5, 1.5, 1.5]} />
          <meshStandardMaterial color="#a855f7" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[2.5, 0, 0]}>
          <boxGeometry args={[3.5, 0.8, 0.08]} />
          <meshStandardMaterial color="#00d4ff" />
        </mesh>
        <mesh position={[-2.5, 0, 0]}>
          <boxGeometry args={[3.5, 0.8, 0.08]} />
          <meshStandardMaterial color="#00d4ff" />
        </mesh>
      </group>

      {/* Right side: Constellation Swarm of Small Satellites */}
      <group ref={swarmRef} position={[0, 1, 0]}>
        <points geometry={swarmPoints}>
          <pointsMaterial size={0.2} color="#00ffff" transparent opacity={0.9} />
        </points>
      </group>
    </group>
  );
}
