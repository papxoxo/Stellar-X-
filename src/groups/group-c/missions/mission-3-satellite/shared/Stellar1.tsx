import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { THEME } from './theme';
import { getFoilMaps, getSolarMaps, getBrushedMetalRoughness } from './procedural';

/**
 * STELLAR-1 — the hero model. One component, driven by props, used on every
 * slide. Full specification in shared/STELLAR-1.md.
 *
 * The seven rules that make this read as hardware rather than as programmer 3D:
 *   1. No raw boxGeometry — everything bevelled (RoundedBox / lathe / extrude)
 *   2. Multi-layer MLI foil: crinkle normals + varying roughness, not flat gold
 *   3. Nine distinct materials, never one shared grey
 *   4. Greebles everywhere — nozzles, brackets, cable runs, fasteners
 *   5. IBL required (see SpaceIBL) or metal renders black
 *   6. Asymmetry by default — dishes differ, antenna is off-centreline
 *   7. Wear is a shader parameter, not a second model
 */

export type PartId =
  | 'bus'
  | 'payload'
  | 'panelL'
  | 'panelR'
  | 'dishHi'
  | 'dishLo'
  | 'antennaOmni'
  | 'thrusterCluster'
  | 'starTracker'
  | 'radiatorL'
  | 'radiatorR'
  | 'battery'
  | 'computer'
  | 'reactionWheels'
  | 'propellantTank'
  | 'separationRing';

export interface Stellar1Props {
  /** Solar arrays: 0 = stowed for launch, 1 = fully deployed. */
  deploy?: number;
  /** 0 = assembled, 1 = fully separated into labelled components. */
  explode?: number;
  /** Per-part explode factor override. If a partId key is present here, its
   *  value (0-1) is used instead of the global `explode` prop. Use this to
   *  animate individual parts snapping back into place on click-to-assemble. */
  partExplode?: Partial<Record<PartId, number>>;
  /** 0 = new, 1 = end of life. Drives cell degradation, pitting, foil bleach. */
  wear?: number;
  /** Isolate and rim-light one part; everything else dims. */
  highlight?: PartId | null;
  /** Colour-code the bus half against the payload half. */
  section?: 'bus' | 'payload' | null;
  /** Payload sensor sweep animation. */
  scanning?: boolean;
  /** Idle rotation rate, rad/s. */
  spin?: number;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  /** Reduces greeble count for mid/far shots and instanced fleets. */
  lod?: 0 | 1 | 2;
}

// ─── Explode paths ─────────────────────────────────────────────────────────────
// Authored offsets, not a uniform radial burst — a radial burst turns into
// visual soup and you cannot read any single component.
// All Y values are ≥ 0 so parts never clip through the platform floor.
const EXPLODE_OFFSETS: Record<string, [number, number, number]> = {
  panelL: [-3.0, 0.6, 0],
  panelR: [3.0, 0.6, 0],
  dishHi: [0, 2.2, 1.8],
  dishLo: [-1.4, 0.8, 2.0],
  antennaOmni: [0.8, 2.4, -0.8],
  payload: [0, 0.3, 2.5],
  radiatorL: [-2.0, 0.4, -1.5],
  radiatorR: [2.0, 0.4, -1.5],
  battery: [-1.6, 0.2, -0.8],
  computer: [1.6, 0.2, -0.8],
  reactionWheels: [0, 0.1, -2.0],
  propellantTank: [0, 0.3, -2.4],
  thrusterCluster: [-1.2, 0.1, 1.6],
  starTracker: [1.4, 1.4, 1.0],
  separationRing: [1.2, 0.1, -1.8],
};

function useExplodeOffset(
  id: string,
  explode: number,
  partExplode?: Partial<Record<string, number>>,
): [number, number, number] {
  const o = EXPLODE_OFFSETS[id];
  if (!o) return [0, 0, 0];
  // Per-part override takes precedence over the global factor
  const factor = partExplode && id in partExplode ? (partExplode[id] ?? explode) : explode;
  if (factor <= 0) return [0, 0, 0];
  return [o[0] * factor, o[1] * factor, o[2] * factor];
}

// ─── Materials ─────────────────────────────────────────────────────────────────

function useStellarMaterials(wear: number) {
  const foil = getFoilMaps();
  const solar = getSolarMaps();
  const brushed = getBrushedMetalRoughness();

  return useMemo(() => {
    // Foil bleaches and dulls with age
    const goldBase = new THREE.Color(THEME.mliGold);
    const bleached = new THREE.Color('#8f8064');
    const goldWorn = goldBase.clone().lerp(bleached, wear * 0.75);

    const mliGold = new THREE.MeshStandardMaterial({
      color: goldWorn,
      metalness: 1.0,
      roughness: 0.32,
      roughnessMap: foil.roughness,
      normalMap: foil.normal,
      normalScale: new THREE.Vector2(0.85, 0.85),
      envMapIntensity: 1.5,
    });

    const mliSilver = new THREE.MeshStandardMaterial({
      color: new THREE.Color(THEME.mliSilver).lerp(new THREE.Color('#8e9298'), wear * 0.5),
      metalness: 1.0,
      roughness: 0.38,
      roughnessMap: foil.roughness,
      normalMap: foil.normal,
      normalScale: new THREE.Vector2(0.7, 0.7),
      envMapIntensity: 1.3,
    });

    const aluminium = new THREE.MeshStandardMaterial({
      color: THEME.aluminium,
      metalness: 0.95,
      roughness: 0.28,
      roughnessMap: brushed,
      envMapIntensity: 1.2,
    });

    // Solar cells desaturate from blue-violet toward grey-brown as they degrade
    const cellTint = new THREE.Color('#ffffff').lerp(new THREE.Color('#b8a48c'), wear * 0.8);
    const solarCell = new THREE.MeshStandardMaterial({
      map: solar.map,
      roughnessMap: solar.roughness,
      color: cellTint,
      metalness: 0.62,
      roughness: 0.24,
      envMapIntensity: 1.4,
    });

    const radiator = new THREE.MeshStandardMaterial({
      color: new THREE.Color(THEME.radiatorWhite).lerp(new THREE.Color('#d8cfa8'), wear * 0.7),
      metalness: 0.05,
      roughness: 0.55,
      envMapIntensity: 0.8,
    });

    const dishWhite = new THREE.MeshStandardMaterial({
      color: THEME.dishWhite,
      metalness: 0.12,
      roughness: 0.42,
      side: THREE.DoubleSide,
      envMapIntensity: 1.0,
    });

    const anodised = new THREE.MeshStandardMaterial({
      color: THEME.anodisedBlack,
      metalness: 0.7,
      roughness: 0.35,
      envMapIntensity: 0.9,
    });

    const nozzle = new THREE.MeshStandardMaterial({
      color: THEME.nozzleScorch,
      metalness: 0.9,
      roughness: 0.62,
      envMapIntensity: 1.0,
    });

    const kapton = new THREE.MeshStandardMaterial({
      color: THEME.kapton,
      metalness: 0.4,
      roughness: 0.5,
      envMapIntensity: 1.1,
    });

    return { mliGold, mliSilver, aluminium, solarCell, radiator, dishWhite, anodised, nozzle, kapton };
  }, [foil, solar, brushed, wear]);
}

type Materials = ReturnType<typeof useStellarMaterials>;

// ─── Sub-assemblies ────────────────────────────────────────────────────────────

/** Parabolic dish built by lathe — a real curve, not a cone. */
function Dish({
  radius,
  material,
  rimMaterial,
  detail = true,
}: {
  radius: number;
  material: THREE.Material;
  rimMaterial: THREE.Material;
  detail?: boolean;
}) {
  const geometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 20;
    for (let i = 0; i <= segments; i++) {
      const r = (i / segments) * radius;
      // y = r² / (4f) — an actual paraboloid
      const y = (r * r) / (4 * radius * 0.62);
      points.push(new THREE.Vector2(r, y));
    }
    return new THREE.LatheGeometry(points, 48);
  }, [radius]);

  const rimGeometry = useMemo(
    () => new THREE.TorusGeometry(radius, radius * 0.035, 8, 48),
    [radius]
  );

  useEffect(() => () => {
    geometry.dispose();
    rimGeometry.dispose();
  }, [geometry, rimGeometry]);

  return (
    <group>
      <mesh geometry={geometry} material={material} castShadow receiveShadow />
      {/* Stiffening rim */}
      <mesh
        geometry={rimGeometry}
        material={rimMaterial}
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, (radius * radius) / (4 * radius * 0.62), 0]}
        castShadow
      />

      {detail && (
        <>
          {/* Feed horn on a tripod — the detail that makes a dish read as a dish */}
          <mesh position={[0, radius * 0.62, 0]} castShadow>
            <cylinderGeometry args={[radius * 0.1, radius * 0.055, radius * 0.22, 12]} />
            <primitive object={rimMaterial} attach="material" />
          </mesh>
          {[0, 1, 2].map((i) => {
            const a = (i / 3) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[
                  Math.cos(a) * radius * 0.55,
                  radius * 0.32,
                  Math.sin(a) * radius * 0.55,
                ]}
                rotation={[Math.cos(a) * 0.5, -a, Math.sin(a) * 0.5]}
                castShadow
              >
                <cylinderGeometry args={[radius * 0.02, radius * 0.02, radius * 0.75, 6]} />
                <primitive object={rimMaterial} attach="material" />
              </mesh>
            );
          })}
        </>
      )}
    </group>
  );
}

/** Bell nozzle with a scorched throat. */
function Nozzle({ scale = 1, material }: { scale?: number; material: THREE.Material }) {
  const geometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 12;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      // Bell curve — narrow throat flaring to the exit plane
      const r = 0.03 + Math.pow(t, 1.7) * 0.09;
      points.push(new THREE.Vector2(r * scale, -t * 0.16 * scale));
    }
    return new THREE.LatheGeometry(points, 16);
  }, [scale]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return <mesh geometry={geometry} material={material} castShadow />;
}

/** One solar wing: three panels on a hinged yoke. */
function SolarWing({
  side,
  deploy,
  materials,
  lod,
}: {
  side: 1 | -1;
  deploy: number;
  materials: Materials;
  lod: 0 | 1 | 2;
}) {
  const panelW = 1.6;
  const panelH = 0.7;
  const panels = lod === 2 ? 1 : 3;

  // Panels unfold in sequence rather than all at once, with a spring ease.
  const hingeAngle = (1 - deploy) * (Math.PI / 2);

  return (
    <group position={[side * 0.62, 0, 0]}>
      {/* Yoke connecting the array to the bus */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.35, 12]} />
        <primitive object={materials.aluminium} attach="material" />
      </mesh>

      {/* Hinge pivot */}
      <mesh position={[side * 0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.14, 12]} />
        <primitive object={materials.anodised} attach="material" />
      </mesh>

      <group position={[side * 0.28, 0, 0]} rotation={[hingeAngle * side, 0, 0]}>
        {Array.from({ length: panels }).map((_, i) => {
          const stagger = Math.max(0, Math.min(1, deploy * 3 - i * 0.7));
          const localHinge = (1 - stagger) * (Math.PI / 2.4);

          return (
            <group
              key={i}
              position={[side * (i * panelW), 0, 0]}
              rotation={[localHinge * side, 0, 0]}
            >
              {/* Panel substrate — bevelled, never a raw box */}
              <RoundedBox
                args={[panelW, 0.028, panelH]}
                radius={0.008}
                smoothness={3}
                position={[side * (panelW / 2), 0, 0]}
                castShadow
                receiveShadow
              >
                <primitive object={materials.solarCell} attach="material" />
              </RoundedBox>

              {/* Rear structural frame */}
              {lod === 0 && (
                <RoundedBox
                  args={[panelW * 0.98, 0.02, panelH * 0.94]}
                  radius={0.006}
                  smoothness={2}
                  position={[side * (panelW / 2), -0.026, 0]}
                  castShadow
                >
                  <primitive object={materials.aluminium} attach="material" />
                </RoundedBox>
              )}

              {/* Inter-panel hinge hardware */}
              {i < panels - 1 && lod !== 2 && (
                <mesh
                  position={[side * panelW, -0.02, 0]}
                  rotation={[Math.PI / 2, 0, 0]}
                  castShadow
                >
                  <cylinderGeometry args={[0.022, 0.022, panelH * 0.9, 8]} />
                  <primitive object={materials.anodised} attach="material" />
                </mesh>
              )}
            </group>
          );
        })}
      </group>
    </group>
  );
}

/** Thruster cluster — three bells on a mounting plate. */
function ThrusterCluster({ materials }: { materials: Materials }) {
  return (
    <group>
      <RoundedBox args={[0.22, 0.06, 0.22]} radius={0.012} smoothness={2} castShadow>
        <primitive object={materials.aluminium} attach="material" />
      </RoundedBox>
      {[
        [0, -0.05, 0],
        [0.08, -0.04, 0.07],
        [-0.08, -0.04, -0.06],
      ].map((p, i) => (
        <group key={i} position={p as [number, number, number]}>
          <Nozzle scale={1} material={materials.nozzle} />
        </group>
      ))}
    </group>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────

export function Stellar1({
  deploy = 1,
  explode = 0,
  partExplode,
  wear = 0,
  highlight = null,
  section = null,
  scanning = false,
  spin = 0,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  lod = 0,
}: Stellar1Props) {
  const rootRef = useRef<THREE.Group>(null);
  const scanRef = useRef<THREE.Mesh>(null);
  const materials = useStellarMaterials(wear);

  const detail = lod === 0;
  const mid = lod !== 2;

  useFrame((state, delta) => {
    if (rootRef.current && spin !== 0) {
      rootRef.current.rotation.y += spin * delta;
    }
    // Ageing introduces a slow attitude wobble
    if (rootRef.current && wear > 0.5) {
      const t = state.clock.getElapsedTime();
      const amp = (wear - 0.5) * 0.12;
      rootRef.current.rotation.z = rotation[2] + Math.sin(t * 0.6) * amp;
      rootRef.current.rotation.x = rotation[0] + Math.cos(t * 0.43) * amp * 0.7;
    }
    if (scanRef.current && scanning) {
      const t = state.clock.getElapsedTime();
      scanRef.current.rotation.z = Math.sin(t * 1.4) * 0.28;
    }
  });

  // Dim everything except the highlighted part
  const dim = highlight !== null;
  const partOpacity = (id: PartId) => (dim && highlight !== id ? 0.22 : 1);

  const busOffset = useExplodeOffset('bus', explode, partExplode);
  const payloadOffset = useExplodeOffset('payload', explode, partExplode);
  const panelLOffset = useExplodeOffset('panelL', explode, partExplode);
  const panelROffset = useExplodeOffset('panelR', explode, partExplode);
  const dishHiOffset = useExplodeOffset('dishHi', explode, partExplode);
  const dishLoOffset = useExplodeOffset('dishLo', explode, partExplode);
  const omniOffset = useExplodeOffset('antennaOmni', explode, partExplode);
  const radLOffset = useExplodeOffset('radiatorL', explode, partExplode);
  const radROffset = useExplodeOffset('radiatorR', explode, partExplode);
  const battOffset = useExplodeOffset('battery', explode, partExplode);
  const compOffset = useExplodeOffset('computer', explode, partExplode);
  const wheelOffset = useExplodeOffset('reactionWheels', explode, partExplode);
  const tankOffset = useExplodeOffset('propellantTank', explode, partExplode);
  const thrustOffset = useExplodeOffset('thrusterCluster', explode, partExplode);
  const trackerOffset = useExplodeOffset('starTracker', explode, partExplode);
  const ringOffset = useExplodeOffset('separationRing', explode, partExplode);

  return (
    <group ref={rootRef} position={position} rotation={rotation} scale={scale}>
      {/* ── BUS ─────────────────────────────────────────────────────────── */}
      <group name="bus" position={busOffset}>
        {/* Primary structure */}
        <RoundedBox args={[1.0, 1.2, 1.0]} radius={0.028} smoothness={4} castShadow receiveShadow>
          <primitive object={materials.aluminium} attach="material" />
        </RoundedBox>

        {/* MLI blanket panels — separate offset shells with visible seams,
            not a texture painted onto the box. */}
        {([
          [0, 0, 0.508, 0, 0, 0],
          [0, 0, -0.508, 0, Math.PI, 0],
          [0.508, 0, 0, 0, Math.PI / 2, 0],
          [-0.508, 0, 0, 0, -Math.PI / 2, 0],
        ] as const).map((p, i) => (
          <mesh
            key={i}
            position={[p[0], p[1], p[2]]}
            rotation={[p[3], p[4], p[5]]}
            castShadow
            receiveShadow
          >
            <planeGeometry args={[0.94, 1.14]} />
            <primitive
              object={i % 3 === 0 ? materials.mliGold : materials.mliSilver}
              attach="material"
            />
          </mesh>
        ))}

        {/* Top blanket */}
        <mesh position={[0, 0.608, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
          <planeGeometry args={[0.94, 0.94]} />
          <primitive object={materials.mliGold} attach="material" />
        </mesh>

        {/* Corner longerons */}
        {detail &&
          ([
            [0.5, 0, 0.5],
            [-0.5, 0, 0.5],
            [0.5, 0, -0.5],
            [-0.5, 0, -0.5],
          ] as const).map((p, i) => (
            <mesh key={i} position={[p[0], p[1], p[2]]} castShadow>
              <cylinderGeometry args={[0.026, 0.026, 1.22, 8]} />
              <primitive object={materials.aluminium} attach="material" />
            </mesh>
          ))}

        {/* Kapton tape runs along the seams */}
        {detail && (
          <>
            <mesh position={[0, 0.35, 0.512]} castShadow>
              <planeGeometry args={[0.9, 0.05]} />
              <primitive object={materials.kapton} attach="material" />
            </mesh>
            <mesh position={[0, -0.4, 0.512]} castShadow>
              <planeGeometry args={[0.9, 0.04]} />
              <primitive object={materials.kapton} attach="material" />
            </mesh>
          </>
        )}

        {/* Cable run — a small greeble that reads as "assembled by people" */}
        {detail && (
          <mesh position={[0.36, 0.1, 0.53]} rotation={[0, 0, 0.22]} castShadow>
            <cylinderGeometry args={[0.018, 0.018, 0.8, 6]} />
            <primitive object={materials.anodised} attach="material" />
          </mesh>
        )}
      </group>

      {/* Propellant tank, visible through a service cutout */}
      <group position={tankOffset}>
        <mesh position={[0, -0.15, -0.2]} castShadow>
          <sphereGeometry args={[0.3, 24, 16]} />
          <primitive object={materials.mliSilver} attach="material" />
        </mesh>
      </group>

      {/* Battery + computer boxes (visible in exploded view) */}
      {explode > 0.05 && (
        <>
          <group position={battOffset}>
            <RoundedBox args={[0.34, 0.22, 0.3]} radius={0.012} smoothness={2} castShadow>
              <primitive object={materials.anodised} attach="material" />
            </RoundedBox>
          </group>
          <group position={compOffset}>
            <RoundedBox args={[0.3, 0.16, 0.26]} radius={0.01} smoothness={2} castShadow>
              <primitive object={materials.aluminium} attach="material" />
            </RoundedBox>
          </group>
          <group position={wheelOffset}>
            {[0, 1, 2, 3].map((i) => {
              const a = (i / 4) * Math.PI * 2;
              return (
                <mesh
                  key={i}
                  position={[Math.cos(a) * 0.18, 0, Math.sin(a) * 0.18]}
                  rotation={[Math.PI / 2, 0, a]}
                  castShadow
                >
                  <cylinderGeometry args={[0.09, 0.09, 0.07, 16]} />
                  <primitive object={materials.aluminium} attach="material" />
                </mesh>
              );
            })}
          </group>
        </>
      )}

      {/* ── SOLAR ARRAYS ────────────────────────────────────────────────── */}
      <group name="panelL" position={panelLOffset} visible={partOpacity('panelL') > 0.5 || !dim}>
        <SolarWing side={-1} deploy={deploy} materials={materials} lod={lod} />
      </group>
      <group name="panelR" position={panelROffset}>
        <SolarWing side={1} deploy={deploy} materials={materials} lod={lod} />
      </group>

      {/* ── PAYLOAD ─────────────────────────────────────────────────────── */}
      <group name="payload" position={[payloadOffset[0], payloadOffset[1] - 0.72, payloadOffset[2]]}>
        {/* Baffled aperture, pointed at Earth */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.28, 0.32, 0.42, 24, 1, true]} />
          <primitive object={materials.anodised} attach="material" />
        </mesh>
        <mesh position={[0, 0.21, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.04, 24]} />
          <primitive object={materials.aluminium} attach="material" />
        </mesh>
        {/* Internal vanes visible at the opening */}
        {detail &&
          [0.06, 0.14, 0.22].map((y, i) => (
            <mesh key={i} position={[0, -0.1 - y, 0]}>
              <torusGeometry args={[0.24 - i * 0.02, 0.01, 6, 24]} />
              <primitive object={materials.anodised} attach="material" />
            </mesh>
          ))}
        {/* Sensor head */}
        <mesh ref={scanRef} position={[0, -0.26, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.24, 0.12, 20]} />
          <primitive object={materials.aluminium} attach="material" />
        </mesh>
        {scanning && (
          <pointLight position={[0, -0.4, 0]} color={THEME.cyan} intensity={2.2} distance={2.5} />
        )}
      </group>

      {/* ── ANTENNAS ────────────────────────────────────────────────────── */}
      {/* High-gain dish, deliberately larger than the low-gain one */}
      <group
        name="dishHi"
        position={[dishHiOffset[0] + 0.12, dishHiOffset[1] + 0.78, dishHiOffset[2]]}
        rotation={[-0.42, 0.2, 0]}
      >
        {/* Two-axis gimbal */}
        <mesh position={[0, -0.14, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.09, 0.14, 12]} />
          <primitive object={materials.anodised} attach="material" />
        </mesh>
        <Dish
          radius={0.62}
          material={materials.dishWhite}
          rimMaterial={materials.aluminium}
          detail={detail}
        />
      </group>

      {/* Low-gain dish, different size and mount — asymmetry rule */}
      {mid && (
        <group
          name="dishLo"
          position={[dishLoOffset[0] - 0.66, dishLoOffset[1] + 0.12, dishLoOffset[2] + 0.42]}
          rotation={[-1.1, -0.5, 0.3]}
        >
          <Dish
            radius={0.3}
            material={materials.dishWhite}
            rimMaterial={materials.aluminium}
            detail={false}
          />
        </group>
      )}

      {/* Omni whip, offset from the centreline */}
      {mid && (
        <group name="antennaOmni" position={[omniOffset[0] + 0.34, omniOffset[1] + 0.62, omniOffset[2] - 0.3]}>
          <mesh position={[0, 0.3, 0]} castShadow>
            <cylinderGeometry args={[0.012, 0.018, 0.62, 8]} />
            <primitive object={materials.aluminium} attach="material" />
          </mesh>
          <mesh position={[0, 0.62, 0]}>
            <sphereGeometry args={[0.032, 10, 10]} />
            <primitive object={materials.anodised} attach="material" />
          </mesh>
        </group>
      )}

      {/* ── RADIATORS ───────────────────────────────────────────────────── */}
      {mid && (
        <>
          <group name="radiatorL" position={[radLOffset[0] - 0.55, radLOffset[1], radLOffset[2] - 0.2]}>
            <RoundedBox args={[0.06, 0.9, 0.5]} radius={0.008} smoothness={2} castShadow receiveShadow>
              <primitive object={materials.radiator} attach="material" />
            </RoundedBox>
            {/* Fluting */}
            {detail &&
              [-0.15, 0, 0.15].map((z, i) => (
                <mesh key={i} position={[-0.04, 0, z]} castShadow>
                  <boxGeometry args={[0.012, 0.86, 0.02]} />
                  <primitive object={materials.aluminium} attach="material" />
                </mesh>
              ))}
          </group>
          <group name="radiatorR" position={[radROffset[0] + 0.55, radROffset[1], radROffset[2] - 0.2]}>
            <RoundedBox args={[0.06, 0.9, 0.5]} radius={0.008} smoothness={2} castShadow receiveShadow>
              <primitive object={materials.radiator} attach="material" />
            </RoundedBox>
          </group>
        </>
      )}

      {/* ── STAR TRACKER — mounted at a deliberately odd angle ──────────── */}
      {mid && (
        <group
          name="starTracker"
          position={[trackerOffset[0] + 0.42, trackerOffset[1] + 0.3, trackerOffset[2] + 0.46]}
          rotation={[0.5, 0.7, 0.2]}
        >
          <mesh castShadow>
            <cylinderGeometry args={[0.09, 0.11, 0.26, 14]} />
            <primitive object={materials.anodised} attach="material" />
          </mesh>
          <mesh position={[0, 0.16, 0]} castShadow>
            <cylinderGeometry args={[0.11, 0.09, 0.08, 14, 1, true]} />
            <primitive object={materials.anodised} attach="material" />
          </mesh>
        </group>
      )}

      {/* ── PROPULSION ──────────────────────────────────────────────────── */}
      <group name="thrusterCluster" position={thrustOffset}>
        {([
          [0.42, -0.62, 0.42],
          [-0.42, -0.62, 0.42],
          [0.42, -0.62, -0.42],
          [-0.42, -0.62, -0.42],
        ] as const).map((p, i) => (
          <group key={i} position={[p[0], p[1], p[2]]}>
            <ThrusterCluster materials={materials} />
          </group>
        ))}
      </group>

      {/* ── SEPARATION RING with bolt circle ────────────────────────────── */}
      <group name="separationRing" position={[ringOffset[0], ringOffset[1] - 0.64, ringOffset[2]]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.42, 0.46, 0.09, 32]} />
          <primitive object={materials.aluminium} attach="material" />
        </mesh>
        {detail &&
          Array.from({ length: 24 }).map((_, i) => {
            const a = (i / 24) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(a) * 0.44, 0.05, Math.sin(a) * 0.44]}
                castShadow
              >
                <cylinderGeometry args={[0.017, 0.017, 0.03, 6]} />
                <primitive object={materials.aluminium} attach="material" />
              </mesh>
            );
          })}
      </group>

      {/* ── Bus / payload section colour-coding (slide 5) ───────────────── */}
      {section && (
        <>
          <pointLight
            position={[0, 0.2, 1.1]}
            color={THEME.cyan}
            intensity={section === 'bus' ? 3.2 : 0.4}
            distance={3.2}
          />
          <pointLight
            position={[0, -1.0, 1.1]}
            color={THEME.amber}
            intensity={section === 'payload' ? 3.2 : 0.4}
            distance={2.4}
          />
        </>
      )}

      {/* ── Status beacons ──────────────────────────────────────────────── */}
      {mid && (
        <>
          <mesh position={[0.46, 0.42, 0.46]}>
            <sphereGeometry args={[0.028, 8, 8]} />
            <meshBasicMaterial color={wear > 0.85 ? THEME.danger : THEME.cyan} />
          </mesh>
          <pointLight
            position={[0.46, 0.42, 0.46]}
            color={wear > 0.85 ? THEME.danger : THEME.cyan}
            intensity={0.5}
            distance={1.4}
          />
        </>
      )}
    </group>
  );
}

export default Stellar1;
