"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/content/home";

const STRIP = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/** Figures that roll up like an odometer when scrolled into view. */
export function StatCounters() {
  const ref = useRef<HTMLDivElement>(null);
  const [rolled, setRolled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setRolled(true);
        // Reset only when scrolled back above, so it replays on the way down.
        else if (entry.boundingClientRect.top > 0) setRolled(false);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-dust className="mt-8 grid grid-cols-1 gap-y-10 desk:grid-cols-4">
      {stats.map((s, si) => (
        <div key={s.tag} className={si === 0 ? "desk:pr-7" : "border-mist desk:border-l desk:px-7"}>
          <div
            className="relative flex items-end font-display text-[clamp(60px,6.4vw,92px)] leading-none font-black tracking-[-0.03em] tabular-nums wdth-125"
            aria-label={`${s.value}${s.suffix}`}
            role="img"
          >
            {s.value.split("").map((ch, ci) => (
              <span key={ci} className="odo" aria-hidden="true">
                <span
                  className="block"
                  style={{
                    transform: rolled ? `translateY(-${10 + Number(ch)}em)` : "translateY(0)",
                    transition: rolled
                      ? `transform ${1.6 + ci * 0.35}s cubic-bezier(.16,.8,.2,1) ${si * 0.15}s`
                      : "none",
                  }}
                >
                  {STRIP.map((n, i) => (
                    <span key={i} className="block h-[1em]">
                      {n}
                    </span>
                  ))}
                </span>
              </span>
            ))}
            <span className="mb-[0.04em] ml-[0.04em] text-[0.5em] leading-none text-orange" aria-hidden="true">
              {s.suffix}
            </span>
          </div>
          <div className="eyebrow mt-[22px] flex items-center gap-2.5 text-[11px] text-slate">
            <span className="relative block size-3.5 border-[1.5px] border-dashed border-stone" aria-hidden="true">
              <span className="absolute top-1 left-1 block size-[3px] bg-orange" />
            </span>
            {s.tag}
          </div>
          <p className="mt-2.5 max-w-[260px] text-lg leading-[1.45] text-ink-3">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
