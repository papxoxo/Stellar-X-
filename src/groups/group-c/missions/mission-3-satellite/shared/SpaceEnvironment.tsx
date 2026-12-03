import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { THEME } from './theme';

/**
 * Scene-wide environment: image-based lighting, starfield and the sun/Earth
 * light rig used by every slide.
 *
 * The IBL is the piece that matters most. Metal with nothing to reflect renders
 * black — that is the single biggest reason hand-built 3D satellites look like
 * grey toys. We build a small environment scene (sun disc, Earth-blue hemisphere
 * below, dark sky) and run it through PMREM, so STELLAR-1's foil and aluminium
 * have something real to catch. No external HDRI, no network request.
 */

// ─── Image-based lighting ──────────────────────────────────────────────────────

function buildEnvScene(): THREE.Scene {
  const scene = new THREE.Scene();

  // Deep space shell
  const skyGeo = new THREE.SphereGeometry(50, 32, 32);
  const skyMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#05070f'),
    side: THREE.BackSide,
  });
  scene.add(new THREE.Mesh(skyGeo, skyMat));

  // Earth albedo from below — real satellites are lit blue from underneath and
  // this is what sells "in orbit" more than any other single cue.
  const earthGeo = new THREE.SphereGeometry(40, 32, 16, 0, Math.PI * 2, Math.PI * 0.55, Math.PI);
  const earthMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(THEME.earthFill),
    side: THREE.BackSide,
  });
  const earthMesh = new THREE.Mesh(earthGeo, earthMat);
  scene.add(earthMesh);

  // Sun disc — small, very bright, gives a crisp specular highlight
  const sunGeo = new THREE.SphereGeometry(3.2, 16, 16);
  const sunMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(12, 11.4, 10) });
  const sun = new THREE.Mesh(sunGeo, sunMat);
  sun.position.set(28, 14, 18);
  scene.add(sun);

  // Soft warm bounce opposite the sun so shadowed metal isn't dead black
  const bounceGeo = new THREE.SphereGeometry(14, 16, 16);
  const bounceMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.09, 0.11, 0.18) });
  const bounce = new THREE.Mesh(bounceGeo, bounceMat);
  bounce.position.set(-26, 6, -20);
  scene.add(bounce);

  return scene;
}

/** Generates the space IBL once and installs it as `scene.environment`. */
export function SpaceIBL({ intensity = 0.55 }: { intensity?: number }) {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();

    const envScene = buildEnvScene();
    const rt = pmrem.fromScene(envScene, 0.04);

    scene.environment = rt.texture;
    scene.environmentIntensity = intensity;

    return () => {
      scene.environment = null;
      rt.dispose();
      pmrem.dispose();
      envScene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        if (mesh.material) (mesh.material as THREE.Material).dispose();
      });
    };
  }, [gl, scene, intensity]);

  return null;
}

// ─── Starfield ─────────────────────────────────────────────────────────────────

const starVertex = /* glsl */ `
  attribute float size;
  attribute float alpha;
  attribute float twinkle;
  varying float vAlpha;
  varying float vTwinkle;
  uniform float time;

  void main() {
    vAlpha = alpha;
    vTwinkle = twinkle;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * (300.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const starFragment = /* glsl */ `
  varying float vAlpha;
  varying float vTwinkle;
  uniform float time;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float core = 1.0 - smoothstep(0.0, 0.5, d);
    core = pow(core, 2.0);

    // Subtle, slow scintillation — never a disco
    float tw = 0.82 + 0.18 * sin(time * 0.8 + vTwinkle * 6.2831);

    vec3 col = mix(vec3(0.78, 0.86, 1.0), vec3(1.0, 0.95, 0.86), vTwinkle);
    gl_FragColor = vec4(col, core * vAlpha * tw);
  }
`;

export function Starfield({ count = 4000, radius = 320 }: { count?: number; radius?: number }) {
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const alphas = new Float32Array(count);
    const twinkles = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const r = radius + Math.random() * radius * 0.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      // Power distribution — many faint stars, few bright ones
      const brightness = Math.pow(Math.random(), 3.2);
      sizes[i] = 0.5 + brightness * 3.2;
      alphas[i] = 0.25 + brightness * 0.75;
      twinkles[i] = Math.random();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('alpha', new THREE.BufferAttribute(alphas, 1));
    geo.setAttribute('twinkle', new THREE.BufferAttribute(twinkles, 1));
    return geo;
  }, [count, radius]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: starVertex,
        fragmentShader: starFragment,
        uniforms: { time: { value: 0 } },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  useFrame((state) => {
    material.uniforms.time.value = state.clock.getElapsedTime();
  });

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return <points geometry={geometry} material={material} frustumCulled={false} renderOrder={-10} />;
}

// ─── Light rig ─────────────────────────────────────────────────────────────────

/**
 * The three-light orbital rig from shared/STELLAR-1.md. Never light a satellite
 * with a single directional light — the silhouette disappears against the
 * starfield and the underside goes flat black.
 */
export function OrbitalLightRig({
  sunPosition = [24, 12, 16] as [number, number, number],
  castShadow = true,
}: {
  sunPosition?: [number, number, number];
  castShadow?: boolean;
}) {
  return (
    <>
      {/* Key — the Sun */}
      <directionalLight
        position={sunPosition}
        intensity={THEME.sunIntensity}
        color={THEME.sunColor}
        castShadow={castShadow}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={120}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-bias={-0.0004}
      />

      {/* Fill — Earth albedo from below */}
      <hemisphereLight
        color={THEME.earthFill}
        groundColor="#0a0f1e"
        intensity={THEME.earthFillIntensity}
        position={[0, -1, 0]}
      />

      {/* Rim — separates the silhouette from the starfield */}
      <directionalLight
        position={[-18, -4, -22]}
        intensity={THEME.rimIntensity}
        color={THEME.rimColor}
      />

      {/* Floor so nothing is ever fully black */}
      <ambientLight intensity={0.06} color="#0a1530" />
    </>
  );
}

// ─── Drifting dust ─────────────────────────────────────────────────────────────

/** Fine particulate that catches the sun. Adds depth cues during camera moves. */
export function SpaceDust({ count = 300, spread = 40 }: { count?: number; spread?: number }) {
  const ref = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count, spread]);

  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        size: 0.05,
        color: new THREE.Color('#9fc4ff'),
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      }),
    []
  );

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.008;
    }
  });

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return <points ref={ref} geometry={geometry} material={material} />;
}
