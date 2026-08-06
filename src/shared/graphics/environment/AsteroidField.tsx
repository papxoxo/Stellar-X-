import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface AsteroidFieldProps {
  count?: number;
  innerRadius?: number;
  outerRadius?: number;
}

/**
 * High-performance instanced asteroid belt with natural rotation & parallax drift
 */
export const AsteroidField: React.FC<AsteroidFieldProps> = ({
  count = 70,
  innerRadius = 25,
  outerRadius = 45,
}) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const asteroidData = useMemo(() => {
    const data = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = innerRadius + Math.random() * (outerRadius - innerRadius);
      const height = (Math.random() - 0.5) * 8;

      data.push({
        position: new THREE.Vector3(
          Math.cos(angle) * dist,
          height,
          Math.sin(angle) * dist
        ),
        rotation: new THREE.Euler(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        ),
        rotationSpeed: new THREE.Vector3(
          (Math.random() - 0.5) * 0.015,
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.015
        ),
        scale: 0.3 + Math.random() * 0.8,
        orbitSpeed: (Math.random() - 0.5) * 0.002,
      });
    }
    return data;
  }, [count, innerRadius, outerRadius]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    asteroidData.forEach((ast, i) => {
      // Rotate object
      ast.rotation.x += ast.rotationSpeed.x * delta * 60;
      ast.rotation.y += ast.rotationSpeed.y * delta * 60;
      ast.rotation.z += ast.rotationSpeed.z * delta * 60;

      // Orbit drift around origin
      const cos = Math.cos(ast.orbitSpeed);
      const sin = Math.sin(ast.orbitSpeed);
      const x = ast.position.x * cos - ast.position.z * sin;
      const z = ast.position.x * sin + ast.position.z * cos;
      ast.position.x = x;
      ast.position.z = z;

      dummy.position.copy(ast.position);
      dummy.rotation.copy(ast.rotation);
      dummy.scale.setScalar(ast.scale);
      dummy.updateMatrix();

      meshRef.current?.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, count]}
      castShadow
      receiveShadow
    >
      <dodecahedronGeometry args={[1, 1]} />
      <meshStandardMaterial
        color="#64748b"
        roughness={0.85}
        metalness={0.25}
        flatShading
      />
    </instancedMesh>
  );
};

export default AsteroidField;
