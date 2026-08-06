import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { exhaustPlumeVertexShader, exhaustPlumeFragmentShader } from '../scene';

interface DeploymentProps {
  stage: number; // 0 = launch, 1 = deploy, 2 = solar array unfold
}

export function RocketDeploymentScene({ stage }: DeploymentProps) {
  const rocketGroup = useRef<THREE.Group>(null);
  const solarPanelRef = useRef<THREE.Group>(null);
  const plumeMatRef = useRef<THREE.ShaderMaterial>(null);

  const plumeMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: exhaustPlumeVertexShader,
        fragmentShader: exhaustPlumeFragmentShader,
        uniforms: { time: { value: 0 } },
        transparent: true,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (plumeMatRef.current) plumeMatRef.current.uniforms.time.value = t;

    // Animate solar panel unfolding
    if (solarPanelRef.current && stage >= 2) {
      solarPanelRef.current.rotation.z = THREE.MathUtils.lerp(
        solarPanelRef.current.rotation.z,
        Math.PI / 2,
        0.05
      );
    }
  });

  return (
    <group position={[0, 4.5, 0]}>
      {/* Starlink Satellite Body */}
      <group ref={rocketGroup}>
        {/* Flat compact satellite chassis */}
        <mesh>
          <boxGeometry args={[1.2, 0.2, 0.8]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Unfolding Solar Array Wing */}
        <group ref={solarPanelRef} position={[0.6, 0, 0]} rotation={[0, 0, 0]}>
          <mesh position={[1.2, 0, 0]}>
            <boxGeometry args={[2.4, 0.04, 0.7]} />
            <meshStandardMaterial color="#00d4ff" emissive="#0080ff" emissiveIntensity={0.4} />
          </mesh>
        </group>

        {/* Krypton Ion Thruster glow */}
        <mesh position={[-0.65, 0, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#00ffff" />
        </mesh>
      </group>

      {/* LEO Orbit Guide Ring (550 km) */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.75, 4.85, 96]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>

      {/* Rocket Plume (Only during launch stage) */}
      {stage === 0 && (
        <mesh position={[0, -2, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.6, 3, 16]} />
          <primitive object={plumeMaterial} ref={plumeMatRef} attach="material" />
        </mesh>
      )}
    </group>
  );
}
