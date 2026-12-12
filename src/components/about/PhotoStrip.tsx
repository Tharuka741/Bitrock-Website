"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

type Photo = { src: string; caption: string; shape: "wide" | "portrait" };

const ARROW =
  "flex size-11 cursor-pointer items-center justify-center border border-ink bg-transparent text-lg text-ink transition-colors hover:bg-ink hover:text-paper disabled:cursor-default disabled:border-rule disabled:text-stone disabled:hover:bg-transparent";

/**
 * Horizontal strip of photos that runs off the edges of the page.
 * Scrolls natively (trackpad, touch) with snap points; the arrows step one
 * photo at a time.
 */
export function PhotoStrip({ photos }: { photos: readonly Photo[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    // Each photo's scroll position when it sits at the content column's left
    // edge (the track's left padding).
    const origin = el.getBoundingClientRect().left + parseFloat(getComputedStyle(el).paddingLeft);
    const x = el.scrollLeft;
    const starts = Array.from(el.children, (c) => x + c.getBoundingClientRect().left - origin);
    const target = dir > 0 ? starts.find((s) => s > x + 2) : [...starts].reverse().find((s) => s < x - 2);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const max = el.scrollWidth - el.clientWidth;
    // Photos near the end can't scroll to the left edge, so stop at the end.
    const left = Math.min(max, target ?? (dir > 0 ? max : 0));
    el.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div className="mt-20">
      <div className="mb-5 flex items-center justify-end gap-2">
        <button type="button" className={ARROW} onClick={() => step(-1)} disabled={atStart} aria-label="Previous photo">
          ←
        </button>
        <button type="button" className={ARROW} onClick={() => step(1)} disabled={atEnd} aria-label="Next photo">
          →
        </button>
      </div>

      {/* Bleeds to both edges of the window. --bleed is the gap between the
          content column and the window (--pad is the column's side padding);
          the same amount of padding keeps photos aligned with the column at
          rest and is the snap offset. */}
      <ul
        ref={track}
        onScroll={update}
        aria-label="Photos of Bitrock at work"
        className="m-0 flex list-none snap-x snap-proximity gap-3 overflow-x-auto p-0 [--bleed:calc((100vw-min(1320px,100vw))/2+var(--pad))] [--pad:20px] [scrollbar-width:none] desk:gap-4 desk:[--pad:40px] [&::-webkit-scrollbar]:hidden"
        style={{
          marginInline: "calc(-1 * var(--bleed))",
          paddingInline: "var(--bleed)",
          scrollPaddingInline: "var(--bleed)",
        }}
      >
        {photos.map((ph) => (
          <li
            key={ph.src}
            className={`shrink-0 snap-start ${
              ph.shape === "wide"
                ? "w-[82vw] desk:w-[calc((min(1320px,100vw)-80px-32px)/2)]"
                : "w-[56vw] desk:w-[calc((min(1320px,100vw)-80px-32px)/4)]"
            }`}
          >
            <figure className="m-0">
              <div className="relative h-[300px] overflow-hidden bg-mist desk:h-[420px]">
                <Image
                  src={ph.src}
                  alt=""
                  fill
                  sizes={ph.shape === "wide" ? "(min-width: 900px) 50vw, 82vw" : "(min-width: 900px) 25vw, 56vw"}
                  className="object-cover"
                />
              </div>
              <figcaption className="eyebrow mt-3 text-[11px] text-slate">{ph.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
