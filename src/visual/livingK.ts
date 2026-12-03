// Original surface study: interference bands turn around an elliptical opening.
// The logo is a separate SVG layer. Neither time nor pointer input moves its edges.
export const livingKFragment = `#version 300 es
precision highp float;

uniform vec2 u_resolution;
uniform vec2 u_pointer;
uniform float u_time;
out vec4 outColor;

void main() {
  vec2 p = (gl_FragCoord.xy * 2.0 - u_resolution) / min(u_resolution.x, u_resolution.y);
  float t = u_time * 0.19;
  vec2 shift = u_pointer * 0.092;
  p -= shift;

  // An open oval, rotated across the field. The radius and phase drift separately.
  vec2 q = mat2(0.84, 0.54, -0.54, 0.84) * p;
  q.x *= 0.78;
  q.y *= 1.30;
  float radius = length(q);
  float angle = atan(q.y, q.x);
  float bend = sin(angle * 2.0 + radius * 3.0 + t) * 0.042
             + sin(angle * 3.0 - radius * 1.6 - t * 0.74) * 0.036;
  float distanceToFold = radius - (0.65 + bend);
  float annulus = exp(-abs(distanceToFold) * 5.4);
  float phase = radius * 45.0 + sin(angle * 2.0 + radius * 3.8 - t) * 3.2
              + 1.2 * sin(angle * 3.0 - radius * 3.0 + t * 1.2);
  float fold = 0.5 + 0.5 * cos(phase);

  // Two lit edges wrap the dark center, with a finer satin texture between them.
  float light = clamp(0.48 + 0.42 * cos(angle * 2.0 + radius * 1.65 - 0.92 + t * 0.28)
                     + 0.10 * cos(angle + 1.25), 0.03, 1.0);
  float sheen = pow(fold, 5.5);
  float glint = pow(fold, 23.0);
  float fine = pow(0.5 + 0.5 * cos(phase * 2.0 + radius * 7.0), 11.0);
  float highlight = pow(light, 2.1) * annulus;
  float edge = smoothstep(0.03, 0.44, radius) * (1.0 - smoothstep(0.75, 1.30, length(p)));
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;

  vec3 graphite = vec3(0.0667, 0.0941, 0.1529);
  vec3 shadow = vec3(0.020, 0.055, 0.068);
  vec3 emerald = vec3(0.058, 0.640, 0.415);
  vec3 reflected = vec3(0.51, 0.86, 0.73);
  vec3 surface = mix(graphite, shadow, annulus * 0.6);
  surface += emerald * (0.14 * annulus * fold + 0.77 * sheen * highlight);
  surface += reflected * sheen * highlight * 0.12;
  surface += reflected * glint * highlight * 0.24 + emerald * fine * highlight * 0.14;
  surface += vec3(grain * annulus * 0.027);
  outColor = vec4(mix(graphite, surface, edge), 1.0);
}
`;
