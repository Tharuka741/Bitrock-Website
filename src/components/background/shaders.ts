// GLSL for the living background. Two passes share one canvas:
//   1. terrain: section colour bands + topographic contour lines
//   2. particles: dust that broke away from the hero chevron

export const MAX_BANDS = 16;

/** Full-screen triangle, no vertex buffer needed. */
export const FULLSCREEN_VS = /* glsl */ `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

// 3D simplex noise: Ashima Arts / Stefan Gustavson (MIT License).
const SIMPLEX = /* glsl */ `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 10.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 105.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}`;

export const TERRAIN_FS = /* glsl */ `#version 300 es
precision highp float;
out vec4 outColor;

// Transparent overlay: section colours are CSS (behind this canvas); this pass
// only draws faint contour lines, premultiplied.

uniform vec2 uRes;          // canvas size, device px
uniform float uScale;       // device px per CSS px
uniform float uScroll;      // window.scrollY, CSS px
uniform float uTerrainY;    // terrain offset, CSS px (parallax)
uniform float uTime;        // seconds
uniform float uMorph;       // scroll-driven reshaping
uniform int uBandCount;
uniform vec2 uBands[${MAX_BANDS}];    // dark sections: top, bottom (page CSS px)

const vec3 SAND_LINE = vec3(0.914, 0.898, 0.875);     // #E9E5DF
const vec3 CHARCOAL_LINE = vec3(0.227, 0.220, 0.204); // #3A3834
const vec3 ORANGE = vec3(0.961, 0.537, 0.169);        // #F5892B

${SIMPLEX}

float terrain(vec2 p, float z) {
  float h = snoise(vec3(p * 0.0012, z));
#ifndef LITE
  h += 0.3 * snoise(vec3(p * 0.003 + 17.0, z * 1.4));
#endif
  return h;
}

// Anti-aliased iso-line of v at every integer, about width CSS px wide.
float contour(float v, float width) {
  float aa = fwidth(v);
  float f = fract(v);
  float d = min(f, 1.0 - f);
  return 1.0 - smoothstep(aa * width * 0.5, aa * (width * 0.5 + 1.0), d);
}

void main() {
  vec2 css = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uScale;
  float pageY = uScroll + css.y;

  // Whether the section under this pixel is dark; picks the line colour.
  float dark = 0.0;
  for (int i = 0; i < ${MAX_BANDS}; i++) {
    if (i >= uBandCount) break;
    vec2 b = uBands[i];
    dark = max(dark, step(b.x, pageY) * step(pageY, b.y));
  }

  vec2 p = vec2(css.x + uTime * 0.6, css.y + uTerrainY);
  float z = uTime * 0.004 + uMorph;
  float v = terrain(p, z) * 4.0;
  float lines = contour(v, 1.0) * 0.7 + contour(v * 0.25, 1.2) * 0.3;

  // Quieter through the middle of the page, where the text sits.
  float edge = smoothstep(0.18, 0.5, abs(css.x / (uRes.x / uScale) - 0.5));
  float alpha = lines * mix(0.4, 0.32, dark) * mix(0.55, 1.0, edge);
  vec3 color = mix(SAND_LINE, CHARCOAL_LINE, dark);

  // Dark sections: a second, sparser field crosses the first; a few true
  // crossings glow faintly orange.
  if (dark > 0.01) {
#ifdef LITE
    const float CROSS_W = 2.0;
#else
    const float CROSS_W = 3.0;
#endif
    float g = snoise(vec3(p * 0.0008 + 40.0, z * 0.6)) * 3.0;
    float cross = contour(v, CROSS_W) * contour(g, CROSS_W);
    vec2 gv = vec2(dFdx(v), dFdy(v));
    vec2 gg = vec2(dFdx(g), dFdy(g));
    float angle = 1.0 - abs(dot(gv, gg)) / max(length(gv) * length(gg), 1e-6);
    cross *= smoothstep(0.25, 0.55, angle);
    cross *= smoothstep(0.55, 0.85, snoise(vec3(p * 0.0025 + 90.0, 3.0 + z * 0.5)));
    float o = cross * dark * 0.35;
    color = mix(color, ORANGE, o / max(alpha + o, 1e-4));
    alpha = max(alpha, o);
  }

  outColor = vec4(color * alpha, alpha);
}`;

export const PARTICLE_VS = /* glsl */ `#version 300 es
precision highp float;
layout(location = 0) in vec4 aPath;   // origin.xy (chevron), target.xy (resting spot), page CSS px
layout(location = 1) in vec4 aMisc;   // size CSS px, seed 0-1, releaseAt, arriveAt (scroll px)
layout(location = 2) in vec3 aColor;

uniform vec2 uView;     // viewport CSS px
uniform float uScroll;  // exact scroll, to place points on screen
uniform float uFlow;    // eased scroll, drives each particle's journey
uniform float uTime;
uniform float uScale;

out vec3 vColor;
out float vAlpha;

void main() {
  float releaseAt = aMisc.z;
  float arriveAt = aMisc.w;
  if (uFlow <= releaseAt) {
    // Still part of the chevron (the DOM illustration draws it).
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    vAlpha = 0.0;
    return;
  }
  float t = clamp((uFlow - releaseAt) / max(arriveAt - releaseAt, 1.0), 0.0, 1.0);
  // Near-linear, so a particle leaves the chevron as soon as it is released and
  // drifts down alongside the reader, easing gently into its resting spot.
  float e = mix(t, t * t * (3.0 - 2.0 * t), 0.35);
  float seed = aMisc.y;

  vec2 pos = mix(aPath.xy, aPath.zw, e);
  // A lazy sideways arc on the way down, and a barely-there hover.
  pos.x += sin(e * 3.14159) * (40.0 + 80.0 * fract(seed * 7.31)) * (fract(seed * 3.17) > 0.5 ? 1.0 : -1.0);
  pos += vec2(sin(uTime * 0.21 + seed * 6.28), cos(uTime * 0.17 + seed * 4.1)) * 4.0;

  vec2 clip = vec2(pos.x, pos.y - uScroll) / uView * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  gl_PointSize = aMisc.x * uScale;

  float fadeIn = clamp((uFlow - releaseAt) / 80.0, 0.0, 1.0);
  float shimmer = 0.85 + 0.15 * sin(uTime * 0.6 + seed * 40.0);
  vAlpha = fadeIn * mix(0.32, 0.3, e) * shimmer;
  vColor = aColor;
}`;

export const PARTICLE_FS = /* glsl */ `#version 300 es
precision highp float;
in vec3 vColor;
in float vAlpha;
out vec4 outColor;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.15, d) * vAlpha;
  outColor = vec4(vColor * a, a);
}`;
