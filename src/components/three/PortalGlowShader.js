export const portalVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const portalFragmentShader = /* glsl */ `
  uniform float uIntensity;
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    // Center of the arched doorway portal
    vec2 center = vec2(0.52, 0.46);
    float dist = length((vUv - center) * vec2(1.15, 0.85));

    // Warm golden-white palette: #FFF3C4 -> #FFE28A -> #F6D365
    vec3 coreColor = vec3(1.0, 0.953, 0.769);   // #FFF3C4
    vec3 midColor  = vec3(1.0, 0.886, 0.541);   // #FFE28A
    vec3 edgeColor = vec3(0.965, 0.827, 0.396); // #F6D365

    float radial = smoothstep(0.95, 0.05, dist);
    float slitGlow = smoothstep(0.55, 1.0, vUv.x) * 0.35;
    float pulse = 0.96 + 0.04 * sin(uTime * 2.2);

    vec3 col = mix(edgeColor, midColor, smoothstep(0.05, 0.55, radial));
    col = mix(col, coreColor, smoothstep(0.45, 0.98, radial + slitGlow * 0.25));

    // HDR emission scales smoothly from 0 (closed) to bright bloom when open
    float energy = (radial * 0.88 + slitGlow + 0.14) * uIntensity * pulse;
    float alpha = clamp(uIntensity * (radial * 0.9 + 0.25), 0.0, 1.0);

    gl_FragColor = vec4(col * energy, alpha);
  }
`;
