// Original pearl and emerald material for the conceptual product-screen hero.
// It is a continuous directional surface; mobile uses a centered crop of the same art.
export const productSurfaceFragment = `#version 300 es
precision highp float;

uniform vec2 u_resolution;
uniform vec2 u_pointer;
uniform float u_time;
out vec4 outColor;

// Height varies along a single directional field: folded material, never rings.
float materialHeight(vec2 p, float time) {
  vec2 q = mat2(0.966, -0.259, 0.259, 0.966) * p;
  float drift = sin(time * 0.22) * 0.028;
  float sweep = q.y + 0.27 * sin(q.x * 1.62 + time * 0.07)
                    + 0.085 * sin(q.x * 3.1 - q.y * 0.7 - time * 0.11);
  float phase = (sweep + drift) * 8.6 + q.x * 0.7;
  return sin(phase) * 0.64
       + sin(phase * 2.0 + 0.65) * 0.14
       + sin(q.x * 1.2 - q.y * 1.8 + time * 0.06) * 0.19;
}

void main() {
  // Height-normalized coordinates preserve the material scale through a crop.
  vec2 p = (gl_FragCoord.xy - u_resolution * 0.5) / u_resolution.y;
  p -= u_pointer * vec2(0.018, 0.012);
  float time = u_time * 0.30;
  float flow = p.x + p.y * 0.26
             + 0.13 * sin(p.y * 3.0 + p.x * 1.1 + time * 0.08);
  float height = materialHeight(p, time);
  vec2 gradient = vec2(dFdx(height), dFdy(height)) * u_resolution.y;
  float relief = mix(0.012, 0.14, smoothstep(-0.75, 0.35, flow));
  vec3 normal = normalize(vec3(-gradient * relief, 1.0));
  vec3 light = normalize(vec3(-0.42, 0.68, 1.4));
  vec3 halfVector = normalize(light + vec3(0.0, 0.0, 1.0));
  float diffuse = max(dot(normal, light), 0.0);
  float matte = pow(max(dot(normal, halfVector), 0.0), 14.0);

  // The quiet left edge belongs to a pearl surface. Emerald gathers on the right.
  float pigment = smoothstep(-0.28, 0.52, flow);
  float fold = smoothstep(-0.8, 0.7, height);
  vec3 pearl = vec3(0.904, 0.949, 0.923);
  vec3 mint = vec3(0.704, 0.868, 0.777);
  vec3 emerald = vec3(0.029, 0.540, 0.352);
  vec3 deepGreen = vec3(0.018, 0.293, 0.198);
  vec3 material = mix(pearl, mix(mint, emerald, 0.86), pigment);
  material = mix(material, deepGreen, pigment * (1.0 - diffuse) * 0.58);
  material *= 0.73 + diffuse * 0.29;
  material += mix(vec3(0.18, 0.22, 0.19), vec3(0.10, 0.24, 0.16), pigment)
            * matte * mix(0.10, 0.55, pigment);
  material += mint * pow(fold, 5.0) * pigment * 0.06;

  // The smaller grain is screen-space and static, avoiding shimmering in motion.
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  material += grain * 0.006;
  outColor = vec4(clamp(material, 0.0, 1.0), 1.0);
}
`;
