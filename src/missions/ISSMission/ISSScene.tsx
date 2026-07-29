import React, { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { ModularEarth } from '../../graphics/earth/ModularEarth';
import { StarfieldLayer } from '../../graphics/environment/StarfieldLayer';
import { ISSObjects } from './ISSObjects';
import { TimelineEngine } from '../../engine/TimelineEngine';
import { createISSTimeline } from './ISSTimeline';
import type { ISSTimelineState } from './ISSTimeline';

interface Props {
  timelineEngine: TimelineEngine;
  onStateChange?: (state: ISSTimelineState) => void;
  onHotspotClick?: (id: string) => void;
}

export const ISSScene: React.FC<Props> = ({ timelineEngine, onStateChange, onHotspotClick }) => {
  const [timelineState, setTimelineState] = useState<ISSTimelineState>({
    orbitProgress: 0,
    orbitCount: 1,
    inShadow: false,
    sunrises: 1,
    sunsets: 1,
  });

  const sunLightRef = useRef<THREE.DirectionalLight>(null);

  useEffect(() => {
    createISSTimeline(timelineEngine, (newState) => {
      setTimelineState(newState);
      if (onStateChange) onStateChange(newState);
    });
  }, [timelineEngine, onStateChange]);

  const angleRad = timelineState.orbitProgress * Math.PI * 2;

  return (
    <group name="iss-mission-scene">
      {/* Starfield Background */}
      <StarfieldLayer count={3500} radius={400} />

      {/* Sun Directional Light (Primary Light Source) */}
      <directionalLight
        ref={sunLightRef}
        position={[40, 5, 20]}
        intensity={3.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />

      {/* Deep Space Ambient Light */}
      <ambientLight color="#0f172a" intensity={0.4} />

      {/* Sun 3D Visual Mesh */}
      <mesh position={[70, 5, 30]}>
        <sphereGeometry args={[8, 32, 32]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* 3D Modular Earth */}
      <ModularEarth radius={4.5} rotationSpeed={0.0003} />

      {/* 51.6° Inclined Orbit Trail Ring */}
      <group rotation={[0, 0, THREE.MathUtils.degToRad(-51.6)]}>
        <mesh>
          <ringGeometry args={[9.45, 9.55, 128]} />
          <meshBasicMaterial
            color="#00d4ff"
            side={THREE.DoubleSide}
            transparent
            opacity={0.4}
          />
        </mesh>
      </group>

      {/* ISS 3D Spacecraft */}
      <ISSObjects
        orbitRadiusX={9.5}
        orbitRadiusY={9.5}
        inclinationDeg={51.6}
        angleRad={angleRad}
        inShadow={timelineState.inShadow}
        onClick={() => {
          if (onHotspotClick) onHotspotClick('iss');
        }}
      />
    </group>
  );
};

export default ISSScene;
