import type { CSSProperties } from "react";

// Geometry for the hero's data-point chevron. Shared by the DOM illustration
// (ChevronDots) and the living background, whose particles break away from it.
// A seeded RNG keeps server and client output identical.

export type ChevronDot = {
  /** Position inside the square illustration, 0–1. */
  x: number;
  y: number;
  /** Diameter in CSS px. */
  size: number;
  /** RGB, 0–255. */
  rgb: [number, number, number];
  /** A loose background speck rather than part of the chevron. */
  speck: boolean;
  style: CSSProperties;
};

function build(): ChevronDot[] {
  let seed = 11;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  const base = [[780, 393], [1157, 760], [1157, 825], [1003, 825], [780, 605], [557, 825], [445, 825], [405, 765]];
  const k = 0.6;
  const map = (pt: number[], dy: number) => [(pt[0] - 405) * k + 44, (pt[1] + dy - 393) * k + 36];
  const polys = [base.map((pt) => map(pt, 0)), base.map((pt) => map(pt, 347))];

  const inside = (x: number, y: number, poly: number[][]) => {
    let c = false;
    for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) {
      const [xa, ya] = poly[a];
      const [xb, yb] = poly[b];
      if (ya > y !== yb > y && x < ((xb - xa) * (y - ya)) / (yb - ya) + xa) c = !c;
    }
    return c;
  };

  const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const c0 = hex("#EE7A14");
  const c1 = hex("#FFC062");
  const mix = (t: number) => c0.map((v, n) => Math.round(v + (c1[n] - v) * t)) as [number, number, number];

  type Raw = { x: number; y: number; size: number; rgb: [number, number, number]; o: number; fx: number; fy: number; speck: boolean };
  const raw: Raw[] = [];
  const step = 8.5;
  for (let gy = 30; gy < 520; gy += step) {
    for (let gx = 36; gx < 504; gx += step) {
      const x = gx + (rand() - 0.5) * 3.4;
      const y = gy + (rand() - 0.5) * 3.4;
      if (!inside(x, y, polys[0]) && !inside(x, y, polys[1])) continue;
      const t = Math.min(1, Math.max(0, ((x - 44) / 451) * 0.45 + ((y - 36) / 467) * 0.55));
      raw.push({ x, y, size: 3.4 + rand() * 2.8, rgb: mix(t), o: 0.82 + rand() * 0.18, fx: 1.2 + rand() * 2.2, fy: 1.2 + rand() * 2.2, speck: false });
    }
  }
  for (let n = 0; n < 60; n++) {
    raw.push({ x: 10 + rand() * 520, y: 10 + rand() * 520, size: 1.6 + rand() * 2.2, rgb: [169, 164, 156], o: 0.15 + rand() * 0.25, fx: 5 + rand() * 7, fy: 5 + rand() * 7, speck: true });
  }

  return raw.map((d) => {
    const delay = (rand() * 1.3).toFixed(2);
    const dur = (2.6 + rand() * 3.2).toFixed(2);
    const tw = (3 + rand() * 4).toFixed(2);
    const style = {
      position: "absolute",
      borderRadius: "50%",
      left: `${(d.x / 540) * 100}%`,
      top: `${(d.y / 540) * 100}%`,
      width: `${d.size.toFixed(1)}px`,
      height: `${d.size.toFixed(1)}px`,
      background: `rgb(${d.rgb.join(",")})`,
      "--o": d.o,
      "--dx": `${((rand() - 0.5) * 420).toFixed(0)}px`,
      "--dy": `${((rand() - 0.5) * 420).toFixed(0)}px`,
      "--fx": `${((rand() < 0.5 ? -1 : 1) * d.fx).toFixed(1)}px`,
      "--fy": `${((rand() < 0.5 ? -1 : 1) * d.fy).toFixed(1)}px`,
      animation: `gather 2.6s cubic-bezier(.2,.7,.2,1) ${delay}s both, drift ${dur}s ease-in-out -${(rand() * 5).toFixed(2)}s infinite alternate, twinkle ${tw}s ease-in-out ${(3 + rand() * 3).toFixed(2)}s infinite`,
    } as CSSProperties;
    return { x: d.x / 540, y: d.y / 540, size: d.size, rgb: d.rgb, speck: d.speck, style };
  });
}

export const chevronDots = build();
