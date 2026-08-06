import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface RedundancyProps {
  failed: boolean;
}

export function RedundancyRerouteScene({ failed }: RedundancyProps) {
  const nodeA = useMemo(() => new THREE.Vector3(-3, 2, 2), []);
  const nodeB = useMemo(() => new THREE.Vector3(0, 3.5, 2.5), []); // Failing node
  const nodeC = useMemo(() => new THREE.Vector3(3, 2, 2), []);
  const backupNode = useMemo(() => new THREE.Vector3(0, 0.5, 3.2), []); // Backup node

  // Primary Path (A -> B -> C)
  const primaryGeo1 = useMemo(() => new THREE.BufferGeometry().setFromPoints([nodeA, nodeB]), [nodeA, nodeB]);
  const primaryGeo2 = useMemo(() => new THREE.BufferGeometry().setFromPoints([nodeB, nodeC]), [nodeB, nodeC]);

  // Backup Path (A -> Backup -> C)
  const backupGeo1 = useMemo(() => new THREE.BufferGeometry().setFromPoints([nodeA, backupNode]), [nodeA, backupNode]);
  const backupGeo2 = useMemo(() => new THREE.BufferGeometry().setFromPoints([backupNode, nodeC]), [backupNode, nodeC]);

  return (
    <group position={[0, 1, 0]}>
      {/* Node A */}
      <mesh position={nodeA}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" />
      </mesh>

      {/* Node B (Failing Node) */}
      <mesh position={nodeB}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial color={failed ? '#ef4444' : '#00d4ff'} emissive={failed ? '#ef4444' : '#00d4ff'} />
      </mesh>

      {/* Node C */}
      <mesh position={nodeC}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" />
      </mesh>

      {/* Backup Node */}
      <mesh position={backupNode}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" />
      </mesh>

      {/* Lines when normal */}
      {!failed && (
        <group>
          <line geometry={primaryGeo1}>
            <lineBasicMaterial color="#00d4ff" linewidth={2} />
          </line>
          <line geometry={primaryGeo2}>
            <lineBasicMaterial color="#00d4ff" linewidth={2} />
          </line>
        </group>
      )}

      {/* Lines when rerouted */}
      {failed && (
        <group>
          <line geometry={primaryGeo1}>
            <lineBasicMaterial color="#ef4444" transparent opacity={0.3} />
          </line>
          <line geometry={backupGeo1}>
            <lineBasicMaterial color="#10b981" linewidth={3} />
          </line>
          <line geometry={backupGeo2}>
            <lineBasicMaterial color="#10b981" linewidth={3} />
          </line>
        </group>
      )}
    </group>
  );
}
