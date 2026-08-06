import * as THREE from 'three';

/**
 * Rayleigh & Mie Atmospheric Scattering Shader
 */
export const AtmosphereShader = {
  uniforms: {
    color: { value: new THREE.Color('#38bdf8') },
    power: { value: 3.5 },
    coefficient: { value: 0.7 },
  },
  vertexShader: `
    varying vec3 vNormal;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform vec3 color;
    uniform float power;
    uniform float coefficient;
    varying vec3 vNormal;
    void main() {
      float intensity = pow(coefficient - dot(vNormal, vec3(0.0, 0.0, 1.0)), power);
      gl_FragColor = vec4(color, intensity);
    }
  `,
};

/**
 * Volumetric Sun Corona Glow Shader
 */
export const SunCoronaShader = {
  uniforms: {
    time: { value: 0 },
    color: { value: new THREE.Color('#fff0b3') },
  },
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vNormal;
    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float time;
    uniform vec3 color;
    varying vec2 vUv;
    varying vec3 vNormal;
    void main() {
      float intensity = pow(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
      gl_FragColor = vec4(color, intensity * 0.8);
    }
  `,
};

/**
 * Earth Night City Lights Shader
 */
export const EarthNightShader = {
  uniforms: {
    sunDirection: { value: new THREE.Vector3(1, 0, 0) },
    cityLightsColor: { value: new THREE.Color('#f59e0b') },
  },
  vertexShader: `
    varying vec3 vNormal;
    varying vec3 vWorldPosition;
    varying vec2 vUv;
    void main() {
      vUv = uv;
      vNormal = normalize(mat3(modelMatrix) * normal);
      vec4 worldPos = modelMatrix * vec4(position, 1.0);
      vWorldPosition = worldPos.xyz;
      gl_Position = projectionMatrix * viewMatrix * worldPos;
    }
  `,
  fragmentShader: `
    uniform vec3 sunDirection;
    uniform vec3 cityLightsColor;
    varying vec3 vNormal;
    varying vec2 vUv;
    void main() {
      float sunDot = dot(normalize(vNormal), normalize(sunDirection));
      float nightIntensity = clamp(-sunDot * 2.0, 0.0, 1.0);
      gl_FragColor = vec4(cityLightsColor, nightIntensity * 0.7);
    }
  `,
};
