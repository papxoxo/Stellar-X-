import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

export function GroundStation({
  activated = false,
}: {
  activated?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (!activated || !groupRef.current) return;
    groupRef.current.scale.setScalar(0.01);
    gsap.to(groupRef.current.scale, {
      x: 1, y: 1, z: 1,
      duration: 1.5,
      delay: 5.0,
      ease: 'back.out(1.5)',
    });
  }, [activated]);

  return (
    // Positioned on the Earth's surface (radius 2.8) in a fixed spot. 
    // We'll place it slightly above the surface (y=1.5+2.75) for visibility.
    <group ref={groupRef} position={[-2.0, 3.2, 3.5]}>
      {/* Dome / Radome */}
      <mesh position={[0, 0.1, 0]}>
        <sphereGeometry args={[0.15, 16, 16, 0, Math.PI*2, 0, Math.PI/2]} />
        <meshStandardMaterial color="#f0f0f0" roughness={0.7} metalness={0.1} />
      </mesh>
      
      {/* Base */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.16, 0.18, 0.04, 16]} />
        <meshStandardMaterial color="#444444" roughness={0.8} />
      </mesh>

      {/* Connection Glow Ring */}
      <mesh position={[0, 0.05, 0]} rotation={[Math.PI/2, 0, 0]}>
        <torusGeometry args={[0.18, 0.01, 8, 32]} />
        <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={2} />
      </mesh>
      
      {/* Small satellite dish nearby */}
      <group position={[0.25, 0.05, -0.1]} rotation={[-0.4, 0.5, 0]}>
        <mesh>
          <sphereGeometry args={[0.08, 16, 8, 0, Math.PI*2, 0, Math.PI/2]} />
          <meshStandardMaterial color="#cccccc" side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.005, 0.005, 0.08]} />
          <meshStandardMaterial color="#222222" />
        </mesh>
      </group>
    </group>
  );
}

export default GroundStation;
