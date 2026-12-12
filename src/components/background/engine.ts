import { chevronDots } from "@/lib/chevron";
import { FULLSCREEN_VS, MAX_BANDS, PARTICLE_FS, PARTICLE_VS, TERRAIN_FS } from "./shaders";

// The living background: one fixed, transparent WebGL2 canvas between the
// section colours (CSS, z -20) and the page content.
//
// Page markup drives it through data attributes:
//   data-bg="ink|sand|paper"  section colour; ink sections switch the line colour
//   data-dust                 an area where particles settle more thickly
//   data-chevron              the hero illustration particles break away from

const PARALLAX = 0.8; // terrain moves at 80% of page speed: drifts, never swims
const MORPH_PER_PX = 0.00005; // how fast the terrain reshapes per px scrolled
const IDLE_FPS = 30; // when the page isn't scrolling
const FLOATS_PER_PARTICLE = 11; // origin(2) target(2) misc(4) color(3)

type Rect = { top: number; bottom: number; left: number; right: number };

type Particle = {
  dot: (typeof chevronDots)[number];
  /** Scroll depth (px) at which it breaks away from the chevron. */
  releaseAt: number;
  /** 0: a dust zone; -1: just below the hero; -2: anywhere below the hero. */
  zone: number;
  u: number;
  v: number;
  size: number;
  seed: number;
};

export type Engine = { destroy(): void };

function compile(gl: WebGL2RenderingContext, type: number, src: string, lite: boolean) {
  const source = lite ? src.replace("#version 300 es", "#version 300 es\n#define LITE") : src;
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, source);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(sh) ?? "shader compile failed");
  }
  return sh;
}

function program(gl: WebGL2RenderingContext, vs: string, fs: string, lite: boolean) {
  const p = gl.createProgram()!;
  gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vs, lite));
  gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fs, lite));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(p) ?? "program link failed");
  }
  return p;
}

function pageRect(el: Element, scrollY: number): Rect {
  const r = el.getBoundingClientRect();
  return { top: r.top + scrollY, bottom: r.bottom + scrollY, left: r.left, right: r.right };
}

export function createEngine(canvas: HTMLCanvasElement): Engine | null {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  const lite = window.matchMedia("(max-width: 900px), (pointer: coarse)").matches;
  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = reducedQuery.matches;

  let terrainProg: WebGLProgram;
  let particleProg: WebGLProgram;
  try {
    terrainProg = program(gl, FULLSCREEN_VS, TERRAIN_FS, lite);
    particleProg = program(gl, PARTICLE_VS, PARTICLE_FS, lite);
  } catch (err) {
    console.warn("[living background] disabled:", err);
    return null;
  }

  const tu = (name: string) => gl.getUniformLocation(terrainProg, name);
  const T = {
    res: tu("uRes"), scale: tu("uScale"), scroll: tu("uScroll"),
    terrainY: tu("uTerrainY"), time: tu("uTime"), morph: tu("uMorph"),
    bandCount: tu("uBandCount"), bands: tu("uBands"),
  };
  const pu = (name: string) => gl.getUniformLocation(particleProg, name);
  const P = { view: pu("uView"), scroll: pu("uScroll"), flow: pu("uFlow"), time: pu("uTime"), scale: pu("uScale") };

  const emptyVao = gl.createVertexArray();

  // ---------------------------------------------------------------- particles
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  const source = chevronDots.filter((d) => !d.speck);
  const count = Math.min(lite ? 90 : 220, source.length);
  const picked = [...source].sort(() => rand() - 0.5).slice(0, count);
  const particles: Particle[] = picked.map((dot) => ({
    dot,
    // Most break away in the first screen of scrolling, a few stragglers later.
    releaseAt: 20 + Math.pow(rand(), 1.4) * 700,
    // 0: a dust zone (stats, Why Bitrock); -1: just below the hero; -2: anywhere.
    zone: ((r) => (r < 0.4 ? -1 : r < 0.75 ? 0 : -2))(rand()),
    u: rand(),
    v: rand(),
    size: Math.max(2, dot.size * (0.55 + rand() * 0.3)),
    seed: rand(),
  }));
  const zoneRoll = particles.map(() => rand());

  const staticData = new Float32Array(count * FLOATS_PER_PARTICLE);

  const particleVao = gl.createVertexArray();
  const staticBuf = gl.createBuffer();
  gl.bindVertexArray(particleVao);
  gl.bindBuffer(gl.ARRAY_BUFFER, staticBuf);
  gl.bufferData(gl.ARRAY_BUFFER, staticData.byteLength, gl.STATIC_DRAW);
  const stride = FLOATS_PER_PARTICLE * 4;
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 4, gl.FLOAT, false, stride, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 4, gl.FLOAT, false, stride, 16);
  gl.enableVertexAttribArray(2);
  gl.vertexAttribPointer(2, 3, gl.FLOAT, false, stride, 32);
  gl.bindVertexArray(null);

  // ------------------------------------------------------------------- layout
  const bands = new Float32Array(MAX_BANDS * 2);
  let bandCount = 0;
  // Pages without a [data-chevron] (e.g. /about) get the contours only.
  let hasChevron = false;

  function measure() {
    const sy = window.scrollY;

    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-bg]")).map((el) => ({
      dark: el.dataset.bg === "ink",
      r: pageRect(el, sy),
    }));
    const liveTop = sections[0]?.r.top ?? 0;
    const liveBottom = Math.max(0, ...sections.map((x) => x.r.bottom));
    bandCount = 0;
    for (const { dark, r } of sections) {
      if (!dark || bandCount >= MAX_BANDS) continue;
      bands.set([r.top, r.bottom], bandCount * 2);
      bandCount++;
    }

    const zones = Array.from(document.querySelectorAll("[data-dust]")).map((el) => pageRect(el, sy));
    const chevronEl = document.querySelector("[data-chevron]");
    const chev = chevronEl ? pageRect(chevronEl, sy) : null;
    hasChevron = chev !== null;
    const width = document.documentElement.clientWidth;
    const viewH = window.innerHeight;
    // Wanderers settle anywhere below the hero, never back on top of it.
    const freeTop = chev ? chev.bottom + 200 : liveTop;

    particles.forEach((p, i) => {
      const ox = chev ? chev.left + p.dot.x * (chev.right - chev.left) : width / 2;
      const oy = chev ? chev.top + p.dot.y * (chev.bottom - chev.top) : liveTop;

      let tx: number;
      let ty: number;
      if (p.zone >= 0 && zones.length) {
        // Each dust zone gets an equal share, so smaller zones end up denser.
        const zr = zones[Math.min(zones.length - 1, Math.floor(zoneRoll[i] * zones.length))];
        tx = zr.left + p.u * (zr.right - zr.left);
        ty = zr.top + p.v * (zr.bottom - zr.top);
      } else if (p.zone === -1) {
        // Near landings make the break-off read clearly in the first screens.
        tx = p.u * width;
        ty = freeTop + p.v * Math.min(1400, Math.max(0, liveBottom - freeTop));
      } else {
        tx = p.u * width;
        ty = freeTop + p.v * Math.max(0, liveBottom - freeTop);
      }

      // Scroll-driven journey: it leaves the chevron at releaseAt and lands as
      // its resting spot reaches the middle of the screen. Scrolling back up
      // reverses it, so the chevron reassembles at the top of the page.
      const arriveAt = Math.max(p.releaseAt + 500, ty - viewH * 0.55);
      const [r, g, b] = p.dot.rgb;
      staticData.set([ox, oy, tx, ty, p.size, p.seed, p.releaseAt, arriveAt, r / 255, g / 255, b / 255], i * FLOATS_PER_PARTICLE);
    });

    gl!.bindBuffer(gl!.ARRAY_BUFFER, staticBuf);
    gl!.bufferSubData(gl!.ARRAY_BUFFER, 0, staticData);
  }

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const scale = lite ? Math.min(dpr, 1) * 0.75 : Math.min(dpr, 1.25);
    const w = Math.max(1, Math.round(canvas.clientWidth * scale));
    const h = Math.max(1, Math.round(canvas.clientHeight * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }

  // ------------------------------------------------------------------- render
  const start = performance.now();
  const now = () => (performance.now() - start) / 1000 + 20; // +20: skip the noise origin

  // Particle progress follows scroll with a little inertia, so a flick of the
  // wheel reads as drift rather than a jump.
  let flow = window.scrollY;

  function draw(t: number) {
    const g = gl!;
    const scrollY = window.scrollY;
    const cssW = canvas.clientWidth;
    const cssH = canvas.clientHeight;
    const scale = canvas.width / cssW;
    flow += (scrollY - flow) * 0.14;
    if (Math.abs(scrollY - flow) < 0.5) flow = scrollY;

    g.viewport(0, 0, canvas.width, canvas.height);
    g.clearColor(0, 0, 0, 0);
    g.clear(g.COLOR_BUFFER_BIT);
    g.enable(g.BLEND);
    g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);

    g.useProgram(terrainProg);
    g.uniform2f(T.res, canvas.width, canvas.height);
    g.uniform1f(T.scale, scale);
    g.uniform1f(T.scroll, scrollY);
    // Reduced motion: terrain is fixed to the page and never reshapes.
    g.uniform1f(T.terrainY, reduced ? scrollY : scrollY * PARALLAX);
    g.uniform1f(T.time, reduced ? 20 : t);
    g.uniform1f(T.morph, reduced ? 0 : scrollY * MORPH_PER_PX);
    g.uniform1i(T.bandCount, bandCount);
    g.uniform2fv(T.bands, bands);
    g.bindVertexArray(emptyVao);
    g.drawArrays(g.TRIANGLES, 0, 3);

    if (!reduced && hasChevron) {
      g.useProgram(particleProg);
      g.uniform2f(P.view, cssW, cssH);
      g.uniform1f(P.scroll, scrollY);
      g.uniform1f(P.flow, flow);
      g.uniform1f(P.time, t);
      g.uniform1f(P.scale, scale);
      g.bindVertexArray(particleVao);
      g.drawArrays(g.POINTS, 0, count);
    }
    g.bindVertexArray(null);
  }

  // --------------------------------------------------------------------- loop
  let raf = 0;
  let lastFrame = 0;
  let lastScrollAt = 0;
  let running = false;
  let pending = 0;

  function frame(ms: number) {
    raf = requestAnimationFrame(frame);
    // Full frame rate while scrolling or while particles catch up with it.
    const scrolling = ms - lastScrollAt < 500 || Math.abs(window.scrollY - flow) >= 0.5;
    if (!scrolling && ms - lastFrame < 1000 / IDLE_FPS - 2) return;
    lastFrame = ms;
    draw(now());
  }

  function play() {
    if (running || reduced || document.hidden) return;
    running = true;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }
  /** Single redraw, used when the loop isn't running (reduced motion). */
  function requestDraw() {
    if (running || pending) return;
    pending = requestAnimationFrame(() => {
      pending = 0;
      draw(now());
    });
  }

  const onScroll = () => {
    lastScrollAt = performance.now();
    if (!running) requestDraw();
  };
  const onVisibility = () => (document.hidden ? stop() : play());
  const onReducedChange = () => {
    reduced = reducedQuery.matches;
    if (reduced) stop();
    else play();
    requestDraw();
  };
  const onContextLost = (e: Event) => {
    e.preventDefault();
    stop();
  };

  // Section heights change with fonts, images and viewport width.
  let measureQueued = 0;
  const ro = new ResizeObserver(() => {
    if (measureQueued) return;
    measureQueued = requestAnimationFrame(() => {
      measureQueued = 0;
      resize();
      measure();
      if (!running) requestDraw();
    });
  });
  ro.observe(document.body);
  ro.observe(canvas);

  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  reducedQuery.addEventListener("change", onReducedChange);
  canvas.addEventListener("webglcontextlost", onContextLost);

  resize();
  measure();
  draw(now());
  play();

  return {
    destroy() {
      stop();
      cancelAnimationFrame(pending);
      cancelAnimationFrame(measureQueued);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedQuery.removeEventListener("change", onReducedChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
    },
  };
}
