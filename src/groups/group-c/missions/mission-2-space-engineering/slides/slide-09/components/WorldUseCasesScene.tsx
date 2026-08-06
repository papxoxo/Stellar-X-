import { useMemo } from 'react';
import * as THREE from 'three';

interface WorldProps {
  activePin: number;
}

export function WorldUseCasesScene({ activePin }: WorldProps) {
  const pins: { name: string; pos: [number, number, number]; icon: string }[] = useMemo(
    () => [
      { name: 'Remote Village (Himalayas)', pos: [-1.8, 2.8, 2.5], icon: '🏔️' },
      { name: 'Mid-Ocean Cargo Ship', pos: [3.2, 0.5, 2.5], icon: '🚢' },
      { name: 'In-Flight Passenger Jet', pos: [0.5, 3.5, 2.2], icon: '✈️' },
      { name: 'Antarctic Research Base', pos: [0, -3.8, 1.5], icon: '❄️' },
      { name: 'Disaster Relief Zone', pos: [-3.2, -1.0, 2.5], icon: '🚨' },
    ],
    []
  );

  return (
    <group>
      {pins.map((pin, idx) => {
        const isSelected = activePin === idx + 1 || activePin === 0;
        return (
          <group key={idx} position={pin.pos}>
            {/* Glowing Pin Beacon */}
            <mesh>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial
                color={isSelected ? '#00d4ff' : '#475569'}
                emissive={isSelected ? '#00d4ff' : '#000000'}
                emissiveIntensity={isSelected ? 1.2 : 0}
              />
            </mesh>

            {/* Vertical Downlink Beam */}
            {isSelected && (
              <line>
                <bufferGeometry
                  attach="geometry"
                  {...new THREE.BufferGeometry().setFromPoints([
                    new THREE.Vector3(0, 0, 0),
                    new THREE.Vector3(0, 2, 0),
                  ])}
                />
                <lineBasicMaterial color="#00d4ff" transparent opacity={0.6} />
              </line>
            )}
          </group>
        );
      })}
    </group>
  );
}
