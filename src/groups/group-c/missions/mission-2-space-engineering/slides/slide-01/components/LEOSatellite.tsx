import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';

// ─── Solar Panel ───────────────────────────────────────────────────────────
function SolarPanel({
  position,
  rotation = [0, 0, 0],
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <group position={position} rotation={rotation as any}>
      <mesh>
        <boxGeometry args={[0.8, 0.01, 0.35]} />
        <meshStandardMaterial color="#1a2040" metalness={0.9} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.007, 0]}>
        <boxGeometry args={[0.75, 0.005, 0.32]} />
        <meshStandardMaterial
          color="#1a3366"
          metalness={0.7}
          roughness={0.4}
          emissive="#0a1a44"
          emissiveIntensity={0.5}
        />
      </mesh>
      {/* Grid Lines */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={`hline-${i}`} position={[-0.3 + i * 0.15, 0.01, 0]}>
          <boxGeometry args={[0.005, 0.003, 0.32]} />
          <meshStandardMaterial color="#334466" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
      {Array.from({ length: 3 }).map((_, i) => (
        <mesh key={`vline-${i}`} position={[0, 0.01, -0.12 + i * 0.12]}>
          <boxGeometry args={[0.75, 0.003, 0.005]} />
          <meshStandardMaterial color="#334466" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

// ─── Antenna ───────────────────────────────────────────────────────────────
function Antenna({
  position,
  rotation = [0, 0, 0],
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <group position={position} rotation={rotation as any}>
      <mesh>
        <cylinderGeometry args={[0.006, 0.004, 0.18, 6]} />
        <meshStandardMaterial color="#889aab" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <sphereGeometry args={[0.012, 8, 8]} />
        <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

// ─── Single Satellite Component ────────────────────────────────────────────
function SingleSatellite({
  orbitOffset,
  onClick,
}: {
  orbitOffset: number;
  onClick?: () => void;
}) {
  const satRef = useRef<THREE.Group>(null);
  
  // Orbit parameters
  const orbitRadius = 4.2;
  const orbitSpeed = 0.06;
  const orbitInclination = (53 * Math.PI) / 180;

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (!satRef.current) return;

    // Orbital motion
    const angle = t * orbitSpeed + orbitOffset;
    const x = orbitRadius * Math.cos(angle);
    const y = orbitRadius * Math.sin(angle) * Math.sin(orbitInclination);
    const z = orbitRadius * Math.sin(angle) * Math.cos(orbitInclination);

    // Position relative to Earth center
    satRef.current.position.set(x, y + 1.5, z + 2); // offset for Earth position

    // Face direction of travel
    const nextAngle = angle + 0.01;
    const nx = orbitRadius * Math.cos(nextAngle);
    const ny = orbitRadius * Math.sin(nextAngle) * Math.sin(orbitInclination);
    const nz = orbitRadius * Math.sin(nextAngle) * Math.cos(orbitInclination);

    const direction = new THREE.Vector3(nx - x, ny - y, nz - z).normalize();
    const up = new THREE.Vector3(x, y, z).normalize();

    const lookMatrix = new THREE.Matrix4();
    lookMatrix.lookAt(new THREE.Vector3(0, 0, 0), direction, up);
    satRef.current.quaternion.setFromRotationMatrix(lookMatrix);

    satRef.current.rotation.x += Math.sin(t * 0.3 + orbitOffset) * 0.001;
  });

  return (
    <group ref={satRef} scale={[0.5, 0.5, 0.5]} onClick={onClick}>
      <mesh>
        <boxGeometry args={[0.18, 0.06, 0.25]} />
        <meshStandardMaterial color="#c0c8d4" metalness={0.85} roughness={0.25} />
      </mesh>
      
      <mesh position={[0, 0.035, 0]}>
        <boxGeometry args={[0.14, 0.005, 0.2]} />
        <meshStandardMaterial color="#8890a0" metalness={0.9} roughness={0.3} />
      </mesh>

      <SolarPanel position={[0.55, 0, 0]} />
      <SolarPanel position={[-0.55, 0, 0]} />

      <Antenna position={[0.05, 0.04, 0.14]} rotation={[0.2, 0, 0]} />
      <Antenna position={[-0.05, 0.04, 0.14]} rotation={[0.2, 0, 0.1]} />
      
      <mesh position={[0, 0.04, 0.12]}>
        <sphereGeometry args={[0.01, 8, 8]} />
        <meshStandardMaterial color="#00ff88" emissive="#00ff88" emissiveIntensity={4} />
      </mesh>
    </group>
  );
}

// ─── Main Satellite Constellation Component ────────────────────────────────
export function LEOSatellite({
  activated = false,
  onClick,
}: {
  activated?: boolean;
  onClick?: () => void;
}) {
  const orbitGroupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (!activated || !orbitGroupRef.current) return;
    orbitGroupRef.current.scale.setScalar(0.01);
    gsap.to(orbitGroupRef.current.scale, {
      x: 1, y: 1, z: 1,
      duration: 1.5,
      delay: 5.0,
      ease: 'power3.out',
    });
  }, [activated]);

  // Create 6 satellites spaced out
  const numSatellites = 6;
  const offsets = Array.from({ length: numSatellites }).map((_, i) => (i * Math.PI * 2) / numSatellites);

  return (
    <group ref={orbitGroupRef}>
      {offsets.map((offset, index) => (
        <SingleSatellite 
          key={index} 
          orbitOffset={offset} 
          onClick={onClick}
        />
      ))}
    </group>
  );
}

export default LEOSatellite;
