import * as THREE from 'three';

export const dataTunnelVertexShader = /* glsl */ `
  attribute float size;
  attribute float offset;
  varying float vOffset;

  void main() {
    vOffset = offset;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const dataTunnelFragmentShader = /* glsl */ `
  varying float vOffset;
  uniform float time;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float dist = length(uv);
    if (dist > 0.5) discard;

    float speedStreak = sin((vOffset * 20.0 - time * 6.0));
    speedStreak = smoothstep(0.4, 1.0, speedStreak);

    vec3 col = mix(vec3(0.0, 0.8, 1.0), vec3(1.0, 0.4, 0.9), vOffset);
    float alpha = (1.0 - smoothstep(0.0, 0.5, dist)) * (0.4 + speedStreak * 0.6);

    gl_FragColor = vec4(col, alpha);
  }
`;
