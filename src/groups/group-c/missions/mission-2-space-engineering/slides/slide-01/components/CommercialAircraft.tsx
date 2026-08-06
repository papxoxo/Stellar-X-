import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';

export function CommercialAircraft({
  activated = false,
  onClick,
}: {
  activated?: boolean;
  onClick?: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const flightPathRef = useRef<THREE.Group>(null);
  const planeRef = useRef<THREE.Group>(null);
  const leftLight = useRef<THREE.Mesh>(null);
  const rightLight = useRef<THREE.Mesh>(null);
  const tailLight = useRef<THREE.Mesh>(null);

  // Entrance animation
  useEffect(() => {
    if (!activated || !groupRef.current) return;
    groupRef.current.scale.setScalar(0.01);
    gsap.to(groupRef.current.scale, {
      x: 1, y: 1, z: 1,
      duration: 1.5,
      delay: 5.5,
      ease: 'power3.out',
    });
  }, [activated]);

  // Flight path parameters
  const orbitRadius = 3.2; // Slightly above Earth (radius 2.8)
  const orbitSpeed = 0.15;
  const orbitInclination = (20 * Math.PI) / 180;

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // 1. Move plane along flight path
    if (flightPathRef.current && planeRef.current) {
      const angle = t * orbitSpeed;
      
      const x = orbitRadius * Math.cos(angle);
      const y = orbitRadius * Math.sin(angle) * Math.sin(orbitInclination);
      const z = orbitRadius * Math.sin(angle) * Math.cos(orbitInclination);

      flightPathRef.current.position.set(x, y + 1.5, z + 2); // Offset by Earth position (0, 1.5, 2)

      // Calculate orientation
      const nextAngle = angle + 0.02;
      const nx = orbitRadius * Math.cos(nextAngle);
      const ny = orbitRadius * Math.sin(nextAngle) * Math.sin(orbitInclination);
      const nz = orbitRadius * Math.sin(nextAngle) * Math.cos(orbitInclination);

      const direction = new THREE.Vector3(nx - x, ny - y, nz - z).normalize();
      const up = new THREE.Vector3(x, y, z).normalize();
      
      const lookMatrix = new THREE.Matrix4();
      lookMatrix.lookAt(new THREE.Vector3(0,0,0), direction, up);
      planeRef.current.quaternion.setFromRotationMatrix(lookMatrix);

      // Add slight roll (banking into turn)
      planeRef.current.rotation.z = -0.15; 
    }

    // 2. Blinking navigation lights
    const flash = Math.sin(t * 10) > 0.5 ? 1 : 0.1;
    const tailFlash = Math.sin(t * 8) > 0 ? 1 : 0.1;
    
    if (leftLight.current) (leftLight.current.material as THREE.MeshStandardMaterial).emissiveIntensity = flash * 3;
    if (rightLight.current) (rightLight.current.material as THREE.MeshStandardMaterial).emissiveIntensity = flash * 3;
    if (tailLight.current) (tailLight.current.material as THREE.MeshStandardMaterial).emissiveIntensity = tailFlash * 4;
  });

  return (
    <group ref={groupRef}>
      <group ref={flightPathRef}>
        <group ref={planeRef} scale={[0.12, 0.12, 0.12]} onClick={onClick}>
          {/* Fuselage */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.8, 16]} />
            <meshStandardMaterial color="#eeeeee" roughness={0.4} metalness={0.2} />
          </mesh>
          
          {/* Nose */}
          <mesh position={[0, 0, 0.4]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color="#eeeeee" roughness={0.4} metalness={0.2} />
          </mesh>
          
          {/* Tail Cone */}
          <mesh position={[0, 0, -0.4]} rotation={[-Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.08, 0.2, 16]} />
            <meshStandardMaterial color="#eeeeee" roughness={0.4} metalness={0.2} />
          </mesh>

          {/* Wings */}
          <mesh position={[0, -0.02, 0]}>
            <boxGeometry args={[1.2, 0.02, 0.2]} />
            <meshStandardMaterial color="#cccccc" roughness={0.5} metalness={0.3} />
          </mesh>
          
          {/* Tail wing (horizontal) */}
          <mesh position={[0, 0, -0.45]}>
            <boxGeometry args={[0.4, 0.02, 0.1]} />
            <meshStandardMaterial color="#cccccc" roughness={0.5} metalness={0.3} />
          </mesh>
          
          {/* Tail fin (vertical) */}
          <mesh position={[0, 0.1, -0.45]} rotation={[0, 0, 0]}>
            <boxGeometry args={[0.02, 0.2, 0.1]} />
            <meshStandardMaterial color="#0055ff" roughness={0.5} metalness={0.3} />
          </mesh>

          {/* Engines */}
          <mesh position={[0.25, -0.06, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.15, 12]} />
            <meshStandardMaterial color="#888888" roughness={0.6} metalness={0.8} />
          </mesh>
          <mesh position={[-0.25, -0.06, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.15, 12]} />
            <meshStandardMaterial color="#888888" roughness={0.6} metalness={0.8} />
          </mesh>

          {/* Starlink Terminal (Phased array bump on top) */}
          <mesh position={[0, 0.08, 0.1]}>
            <boxGeometry args={[0.06, 0.02, 0.12]} />
            <meshStandardMaterial color="#444444" roughness={0.8} />
          </mesh>
          
          {/* Terminal glow / active status */}
          <mesh position={[0, 0.09, 0.1]} rotation={[-Math.PI/2, 0, 0]}>
            <circleGeometry args={[0.02, 8]} />
            <meshStandardMaterial color="#00ff88" emissive="#00ff88" emissiveIntensity={2} />
          </mesh>

          {/* Navigation Lights */}
          <mesh ref={leftLight} position={[-0.58, 0, 0.05]}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshStandardMaterial color="#ff0000" emissive="#ff0000" />
          </mesh>
          <mesh ref={rightLight} position={[0.58, 0, 0.05]}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshStandardMaterial color="#00ff00" emissive="#00ff00" />
          </mesh>
          <mesh ref={tailLight} position={[0, 0.2, -0.48]}>
            <sphereGeometry args={[0.015, 8, 8]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" />
          </mesh>

          {/* Interaction Hitbox */}
          <mesh visible={false}>
            <boxGeometry args={[1.5, 0.5, 1.2]} />
            <meshBasicMaterial />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export default CommercialAircraft;
