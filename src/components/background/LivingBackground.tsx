"use client";

import { useEffect, useRef } from "react";
import { createEngine } from "./engine";

/**
 * One continuous layer behind the homepage content: faint terrain contours and
 * dust drifting down from the hero chevron. The canvas is transparent and sits
 * above the section colours (CSS, see globals.css) and below all content.
 * Without WebGL2 the page simply shows the section colours.
 */
export function LivingBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const engine = createEngine(canvas);
    return () => engine?.destroy();
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 block h-lvh w-full" />;
}
