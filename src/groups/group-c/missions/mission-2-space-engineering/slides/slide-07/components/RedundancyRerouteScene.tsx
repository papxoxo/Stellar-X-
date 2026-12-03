import { useMemo } from 'react';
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

  const matPrimary = useMemo(() => new THREE.LineBasicMaterial({ color: '#00d4ff' }), []);
  const matFailed = useMemo(
    () => new THREE.LineBasicMaterial({ color: '#ef4444', transparent: true, opacity: 0.3 }),
    []
  );
  const matBackup = useMemo(() => new THREE.LineBasicMaterial({ color: '#10b981' }), []);

  const primaryLine1 = useMemo(() => new THREE.Line(primaryGeo1, matPrimary), [primaryGeo1, matPrimary]);
  const primaryLine2 = useMemo(() => new THREE.Line(primaryGeo2, matPrimary), [primaryGeo2, matPrimary]);
  const failedLine1 = useMemo(() => new THREE.Line(primaryGeo1, matFailed), [primaryGeo1, matFailed]);
  const backupLine1 = useMemo(() => new THREE.Line(backupGeo1, matBackup), [backupGeo1, matBackup]);
  const backupLine2 = useMemo(() => new THREE.Line(backupGeo2, matBackup), [backupGeo2, matBackup]);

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
          <primitive object={primaryLine1} />
          <primitive object={primaryLine2} />
        </group>
      )}

      {/* Lines when rerouted */}
      {failed && (
        <group>
          <primitive object={failedLine1} />
          <primitive object={backupLine1} />
          <primitive object={backupLine2} />
        </group>
      )}
    </group>
  );
}
