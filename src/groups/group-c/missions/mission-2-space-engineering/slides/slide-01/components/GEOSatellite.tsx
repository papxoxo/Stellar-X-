import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';

export function GEOSatellite({
  activated = false,
}: {
  activated?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const satRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (!activated || !groupRef.current) return;
    groupRef.current.scale.setScalar(0.01);
    gsap.to(groupRef.current.scale, {
      x: 1, y: 1, z: 1,
      duration: 2.0,
      delay: 4.0,
      ease: 'power2.out',
    });
  }, [activated]);

  useFrame((state) => {
    if (satRef.current) {
      // Extremely slow rotation, as GEO satellites maintain fixed relative position to Earth,
      // but we add a tiny bit of rotation to make it feel alive in 3D space.
      satRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.05;
      satRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[-8, 6, -10]}> {/* Positioned far away */}
      <group ref={satRef} scale={[1.5, 1.5, 1.5]}>
        
        {/* Main Bus (Body) */}
        <mesh>
          <boxGeometry args={[0.6, 0.8, 0.6]} />
          <meshStandardMaterial color="#dddddd" roughness={0.3} metalness={0.8} />
        </mesh>
        
        {/* Gold foil wrapping on the bus */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.62, 0.78, 0.62]} />
          <meshStandardMaterial 
            color="#ffcc00" 
            roughness={0.4} 
            metalness={0.9} 
            bumpScale={0.02} 
          />
        </mesh>

        {/* Huge Solar Arrays */}
        <group position={[1.5, 0, 0]}>
          <mesh>
            <boxGeometry args={[2.2, 0.02, 0.8]} />
            <meshStandardMaterial color="#1a2b4c" roughness={0.2} metalness={0.8} />
          </mesh>
          {/* Solar Panel details */}
          <mesh position={[0, 0.015, 0]}>
            <boxGeometry args={[2.1, 0.01, 0.7]} />
            <meshStandardMaterial color="#0f1a30" roughness={0.4} metalness={0.5} emissive="#050a15" />
          </mesh>
          {/* Connector boom */}
          <mesh position={[-1.25, 0, 0]} rotation={[0, 0, Math.PI/2]}>
            <cylinderGeometry args={[0.04, 0.04, 0.5, 8]} />
            <meshStandardMaterial color="#666666" roughness={0.5} metalness={0.8} />
          </mesh>
        </group>

        <group position={[-1.5, 0, 0]}>
          <mesh>
            <boxGeometry args={[2.2, 0.02, 0.8]} />
            <meshStandardMaterial color="#1a2b4c" roughness={0.2} metalness={0.8} />
          </mesh>
          {/* Solar Panel details */}
          <mesh position={[0, 0.015, 0]}>
            <boxGeometry args={[2.1, 0.01, 0.7]} />
            <meshStandardMaterial color="#0f1a30" roughness={0.4} metalness={0.5} emissive="#050a15" />
          </mesh>
          {/* Connector boom */}
          <mesh position={[1.25, 0, 0]} rotation={[0, 0, Math.PI/2]}>
            <cylinderGeometry args={[0.04, 0.04, 0.5, 8]} />
            <meshStandardMaterial color="#666666" roughness={0.5} metalness={0.8} />
          </mesh>
        </group>

        {/* Large Communication Dishes */}
        <mesh position={[0, 0, 0.4]} rotation={[Math.PI/2, 0, 0]}>
          <sphereGeometry args={[0.4, 32, 16, 0, Math.PI*2, 0, Math.PI/2]} />
          <meshStandardMaterial color="#eeeeee" roughness={0.5} metalness={0.2} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0, 0.4]} rotation={[Math.PI/2, 0, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 0.4]} />
          <meshStandardMaterial color="#444444" />
        </mesh>
        <mesh position={[0, -0.2, 0.6]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#222222" />
        </mesh>

        <mesh position={[0, 0.5, 0]} rotation={[-Math.PI/4, 0, 0]}>
          <sphereGeometry args={[0.25, 32, 16, 0, Math.PI*2, 0, Math.PI/2]} />
          <meshStandardMaterial color="#eeeeee" roughness={0.5} metalness={0.2} side={THREE.DoubleSide} />
        </mesh>
        
        {/* Antenna Mast */}
        <mesh position={[0, 0.7, 0]}>
          <cylinderGeometry args={[0.01, 0.02, 0.6]} />
          <meshStandardMaterial color="#aaaaaa" metalness={0.9} roughness={0.3} />
        </mesh>
        
      </group>
    </group>
  );
}

export default GEOSatellite;
