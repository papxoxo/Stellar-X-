import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Earth, built from real NASA imagery.
 *
 * Mission 2 generates continents from fBm noise, which reads as a marbled
 * ball rather than a planet. Slide 1 of this mission opens on Earth for two
 * silent seconds, so it has to be the real thing.
 *
 * Maps (see public/textures/README.md for sources and licensing):
 *   day.jpg       Blue Marble Next Generation albedo
 *   night.jpg     Black Marble / VIIRS city lights
 *   clouds.jpg    luminance cloud composite
 *   elevation.jpg GEBCO-08 revised elevation — also the ocean mask, because
 *                 ocean is exactly 0 in that product
 */

export const EARTH_TEXTURES = {
  day: '/textures/earth/day.jpg',
  night: '/textures/earth/night.jpg',
  clouds: '/textures/earth/clouds.jpg',
  elevation: '/textures/earth/elevation.jpg',
} as const;

const earthVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vPositionW;

  void main() {
    vUv = uv;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vPositionW = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
  }
`;

const earthFragment = /* glsl */ `
  uniform sampler2D dayMap;
  uniform sampler2D nightMap;
  uniform sampler2D elevationMap;
  uniform sampler2D cloudsMap;
  uniform vec3 sunDirection;
  uniform vec3 cameraPos;
  uniform float time;
  uniform float cloudOffset;

  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vPositionW;

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(cameraPos - vPositionW);
    vec3 L = normalize(sunDirection);

    float NdotL = dot(N, L);

    // ── Terrain relief ─────────────────────────────────────────────────────
    // Derive a normal perturbation from the elevation map so mountain ranges
    // catch light near the terminator, where raking light makes relief visible.
    float texel = 1.0 / 2048.0;
    float hL = texture2D(elevationMap, vUv - vec2(texel, 0.0)).r;
    float hR = texture2D(elevationMap, vUv + vec2(texel, 0.0)).r;
    float hD = texture2D(elevationMap, vUv - vec2(0.0, texel)).r;
    float hU = texture2D(elevationMap, vUv + vec2(0.0, texel)).r;
    vec3 relief = normalize(vec3((hL - hR) * 2.2, (hD - hU) * 2.2, 1.0));

    // Tangent basis for equirectangular UVs
    vec3 T = normalize(cross(vec3(0.0, 1.0, 0.0), N));
    vec3 B = normalize(cross(N, T));
    vec3 Nr = normalize(N + (T * relief.x + B * relief.y) * 0.55);
    float NdotLr = dot(Nr, L);

    // ── Day / night ────────────────────────────────────────────────────────
    vec3 dayColor = texture2D(dayMap, vUv).rgb;
    vec3 nightColor = texture2D(nightMap, vUv).rgb;

    // Ocean mask: elevation is exactly 0 over water in this NASA product.
    float elevation = texture2D(elevationMap, vUv).r;
    float isLand = smoothstep(0.004, 0.02, elevation);
    float isOcean = 1.0 - isLand;

    // Soft terminator — the day/night boundary is a gradient, not an edge
    float dayAmount = smoothstep(-0.18, 0.22, NdotLr);
    float lambert = max(NdotLr, 0.0);

    vec3 litDay = dayColor * (0.06 + lambert * 1.15);

    // ── Ocean specular ─────────────────────────────────────────────────────
    // Only water gets a sun glint, and only on the sunlit side.
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(Nr, H), 0.0), 90.0);
    vec3 oceanGlint = vec3(1.0, 0.96, 0.88) * spec * isOcean * 1.6 * step(0.0, NdotL);

    // ── City lights ────────────────────────────────────────────────────────
    // Only on the dark side, only over land, and warm.
    float nightAmount = 1.0 - dayAmount;
    vec3 cityLights = nightColor * nightAmount * isLand * 1.9;
    cityLights *= vec3(1.15, 0.92, 0.62);

    vec3 color = litDay * dayAmount + oceanGlint + cityLights;

    // Faint airglow so the night side is never pure black
    color += vec3(0.008, 0.014, 0.03) * nightAmount;

    // ── Clouds ─────────────────────────────────────────────────────────────
    // Rendered on the globe as well as on the shell above, so cloud shadow
    // reads on the surface.
    float cloud = texture2D(cloudsMap, vec2(vUv.x + cloudOffset, vUv.y)).r;
    float cloudShadowOffset = 0.004;
    float cloudShadow = texture2D(
      cloudsMap,
      vec2(vUv.x + cloudOffset - cloudShadowOffset, vUv.y + cloudShadowOffset)
    ).r;
    color *= 1.0 - cloudShadow * 0.35 * dayAmount;

    // NOTE: no <tonemapping_fragment> / <colorspace_fragment> includes here.
    // Those chunks depend on uniforms ShaderMaterial does not provide, and a
    // failed shader compile takes the entire 3D subtree down with it. The
    // renderer's ACESFilmic pass handles the rest.
    gl_FragColor = vec4(color, 1.0);
  }
`;

const atmosphereVertex = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vPositionW;

  void main() {
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vPositionW = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
  }
`;

const atmosphereFragment = /* glsl */ `
  uniform vec3 sunDirection;
  uniform vec3 cameraPos;
  varying vec3 vNormalW;
  varying vec3 vPositionW;

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(cameraPos - vPositionW);
    vec3 L = normalize(sunDirection);

    // Rim intensity — thin at the centre of the disc, thick at the limb
    float rim = 1.0 - max(dot(V, N), 0.0);
    rim = pow(rim, 2.6);

    float sunFacing = max(dot(N, L), 0.0);

    // Rayleigh-ish: blue overhead, warm at the grazing sunlit limb
    vec3 deepBlue = vec3(0.16, 0.42, 0.92);
    vec3 warmLimb = vec3(1.0, 0.62, 0.33);
    float grazing = pow(1.0 - abs(dot(N, L)), 5.0);

    vec3 col = mix(deepBlue, warmLimb, grazing * 0.75);
    col *= 0.16 + sunFacing * 1.5;

    float alpha = rim * (0.22 + sunFacing * 0.85);

    gl_FragColor = vec4(col, alpha);
  }
`;

export interface EarthPBRProps {
  radius?: number;
  /** World-space direction toward the sun. */
  sunDirection?: THREE.Vector3;
  /** Rotation rate in rad/s. */
  rotationSpeed?: number;
  position?: [number, number, number];
  /** Initial Y rotation — use to frame a specific region (e.g. India). */
  initialRotation?: number;
  showClouds?: boolean;
  showAtmosphere?: boolean;
}

export function EarthPBR({
  radius = 4,
  sunDirection,
  rotationSpeed = 0.02,
  position = [0, 0, 0],
  initialRotation = 0,
  showClouds = true,
  showAtmosphere = true,
}: EarthPBRProps) {
  const groupRef = useRef<THREE.Group>(null);
  const surfaceRef = useRef<THREE.Mesh>(null);
  const cloudRef = useRef<THREE.Mesh>(null);

  const [dayMap, nightMap, cloudsMap, elevationMap] = useTexture([
    EARTH_TEXTURES.day,
    EARTH_TEXTURES.night,
    EARTH_TEXTURES.clouds,
    EARTH_TEXTURES.elevation,
  ]);

  const sunDir = useMemo(
    () => (sunDirection ? sunDirection.clone().normalize() : new THREE.Vector3(24, 12, 16).normalize()),
    [sunDirection]
  );

  useEffect(() => {
    dayMap.colorSpace = THREE.SRGBColorSpace;
    nightMap.colorSpace = THREE.SRGBColorSpace;
    // Cloud and elevation maps carry data, not colour — must stay linear.
    cloudsMap.colorSpace = THREE.NoColorSpace;
    elevationMap.colorSpace = THREE.NoColorSpace;

    [dayMap, nightMap, cloudsMap, elevationMap].forEach((t) => {
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.ClampToEdgeWrapping;
      t.anisotropy = 8;
      t.needsUpdate = true;
    });
  }, [dayMap, nightMap, cloudsMap, elevationMap]);

  const surfaceMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: earthVertex,
        fragmentShader: earthFragment,
        uniforms: {
          dayMap: { value: dayMap },
          nightMap: { value: nightMap },
          cloudsMap: { value: cloudsMap },
          elevationMap: { value: elevationMap },
          sunDirection: { value: sunDir },
          cameraPos: { value: new THREE.Vector3() },
          time: { value: 0 },
          cloudOffset: { value: 0 },
        },
      }),
    [dayMap, nightMap, cloudsMap, elevationMap, sunDir]
  );

  const cloudMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: cloudsMap,
        alphaMap: cloudsMap,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
        roughness: 1,
        metalness: 0,
        color: new THREE.Color('#ffffff'),
      }),
    [cloudsMap]
  );

  const atmosphereMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: atmosphereVertex,
        fragmentShader: atmosphereFragment,
        uniforms: {
          sunDirection: { value: sunDir },
          cameraPos: { value: new THREE.Vector3() },
        },
        transparent: true,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [sunDir]
  );

  const surfaceGeometry = useMemo(() => new THREE.SphereGeometry(radius, 128, 64), [radius]);
  const cloudGeometry = useMemo(() => new THREE.SphereGeometry(radius * 1.012, 96, 48), [radius]);
  const atmosphereGeometry = useMemo(() => new THREE.SphereGeometry(radius * 1.09, 64, 32), [radius]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    surfaceMaterial.uniforms.time.value = t;
    surfaceMaterial.uniforms.cameraPos.value.copy(state.camera.position);
    atmosphereMaterial.uniforms.cameraPos.value.copy(state.camera.position);

    if (surfaceRef.current) {
      surfaceRef.current.rotation.y = initialRotation + t * rotationSpeed;
    }
    // Clouds drift slightly faster than the surface — a real parallax cue.
    if (cloudRef.current) {
      cloudRef.current.rotation.y = initialRotation + t * rotationSpeed * 1.22;
    }
    surfaceMaterial.uniforms.cloudOffset.value = (t * rotationSpeed * 0.2) / (Math.PI * 2);
  });

  useEffect(() => {
    return () => {
      surfaceGeometry.dispose();
      cloudGeometry.dispose();
      atmosphereGeometry.dispose();
      surfaceMaterial.dispose();
      cloudMaterial.dispose();
      atmosphereMaterial.dispose();
    };
  }, [
    surfaceGeometry,
    cloudGeometry,
    atmosphereGeometry,
    surfaceMaterial,
    cloudMaterial,
    atmosphereMaterial,
  ]);

  return (
    <group ref={groupRef} position={position}>
      <mesh
        ref={surfaceRef}
        geometry={surfaceGeometry}
        material={surfaceMaterial}
        receiveShadow
        renderOrder={1}
      />

      {showClouds && (
        <mesh
          ref={cloudRef}
          geometry={cloudGeometry}
          material={cloudMaterial}
          renderOrder={2}
        />
      )}

      {showAtmosphere && (
        <mesh geometry={atmosphereGeometry} material={atmosphereMaterial} renderOrder={3} />
      )}
    </group>
  );
}

export default EarthPBR;
