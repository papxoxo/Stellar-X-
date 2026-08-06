import { useMemo } from 'react';
import * as THREE from 'three';

export function GroundLandscapeScene() {
  const terrainGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(30, 20, 32, 32);
    const pos = geo.attributes.position.array as Float32Array;
    for (let i = 0; i < pos.length / 3; i++) {
      const x = pos[i * 3];
      const y = pos[i * 3 + 1];
      pos[i * 3 + 2] = Math.sin(x * 0.4) * Math.cos(y * 0.4) * 0.4;
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <group position={[0, -3.8, 2]} rotation={[-Math.PI / 2.5, 0, 0]}>
      {/* Dark futuristic grid terrain */}
      <mesh geometry={terrainGeo}>
        <meshStandardMaterial color="#0b1329" wireframe transparent opacity={0.15} />
      </mesh>
    </group>
  );
}
