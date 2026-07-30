import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { SemanticSceneBlueprint } from '../../engine/director/AISceneDirector';
import { ModularEarth } from '../earth/ModularEarth';
import { StarfieldLayer } from '../environment/StarfieldLayer';
import { ProceduralNebula } from '../procedural/nebula/ProceduralNebula';
import { ProceduralAurora } from '../procedural/aurora/ProceduralAurora';
import { ProceduralBlackHole } from '../procedural/blackhole/ProceduralBlackHole';
import { ISSObjects } from '../../missions/ISSMission/ISSObjects';

interface Props {
  blueprint: SemanticSceneBlueprint;
  orbitProgress?: number;
  inShadow?: boolean;
  onHotspotClick?: (id: string) => void;
}

export const AIDirectedEnvironment: React.FC<Props> = ({
  blueprint,
  orbitProgress = 0,
  inShadow = false,
  onHotspotClick,
}) => {
  const sunLightRef = useRef<THREE.DirectionalLight>(null);

  const angleRad = useMemo(() => orbitProgress * Math.PI * 2, [orbitProgress]);

  return (
    <group name={`ai-environment-${blueprint.id}`}>
      {/* 1. Procedural Starfield & Deep Space Environment */}
      <StarfieldLayer
        count={blueprint.proceduralEffects.starCount}
        radius={450}
      />

      {/* 2. Volumetric Deep Space Nebula Layer */}
      <ProceduralNebula
        glowColor={blueprint.proceduralEffects.nebulaGlowColor}
        density={blueprint.proceduralEffects.dustDensity}
      />

      {/* 3. AI Directorial Lighting */}
      <directionalLight
        ref={sunLightRef}
        position={blueprint.lighting.sunPosition}
        color={blueprint.lighting.sunColor}
        intensity={blueprint.lighting.sunIntensity}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />

      <ambientLight
        color={blueprint.lighting.ambientColor}
        intensity={blueprint.lighting.ambientIntensity}
      />

      {/* 4. Subject Assembly based on AI Blueprint */}
      {blueprint.primarySubject === 'ISS' && (
        <>
          <group
            onClick={(e) => {
              e.stopPropagation();
              if (onHotspotClick) onHotspotClick('earth');
            }}
          >
            <ModularEarth radius={4.5} rotationSpeed={blueprint.proceduralEffects.cloudMotionSpeed} />
            <ProceduralAurora intensity={blueprint.proceduralEffects.auroraIntensity} radius={4.6} />
          </group>

          {/* 51.6° Inclined Orbit Ring */}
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

          <ISSObjects
            orbitRadiusX={9.5}
            orbitRadiusY={9.5}
            inclinationDeg={51.6}
            angleRad={angleRad}
            inShadow={inShadow}
            onClick={() => {
              if (onHotspotClick) onHotspotClick('iss');
            }}
          />
        </>
      )}

      {blueprint.primarySubject === 'BLACK_HOLE' && (
        <ProceduralBlackHole radius={4.5} />
      )}

      {blueprint.primarySubject === 'SUN' && (
        <mesh
          position={[0, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            if (onHotspotClick) onHotspotClick('sun');
          }}
        >
          <sphereGeometry args={[7, 64, 64]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      )}

      {blueprint.primarySubject === 'MARS' && (
        <group
          onClick={(e) => {
            e.stopPropagation();
            if (onHotspotClick) onHotspotClick('mars');
          }}
        >
          <mesh receiveShadow castShadow>
            <sphereGeometry args={[4.5, 64, 64]} />
            <meshStandardMaterial
              color="#c25535"
              roughness={0.8}
              metalness={0.1}
            />
          </mesh>
        </group>
      )}
    </group>
  );
};

export default AIDirectedEnvironment;
