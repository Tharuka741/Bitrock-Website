"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { solutionTiles } from "@/content/home";
import { SectionRule } from "@/components/ui/SectionRule";
import { SectionHeading } from "@/components/ui/SectionHeading";

const num = (i: number) => `0${i + 1}`;

// Line icons from the design, one per solution, in the same order.
const icons = [
  "M11 4.5a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13M16 16l4.5 4.5",
  "M4 20h16M7 20v-6M12 20V8M17 20v-9",
  "M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 1 0 0-17M15.5 8.5l-2 5-5 2 2-5z",
  "M3.5 17.5l6-6 4 4 7-7.5M15 8h5.5v5.5",
  "M19.5 12a7.5 7.5 0 0 1-13 5.1M4.5 12a7.5 7.5 0 0 1 13-5.1M17.5 3.5v3.6h-3.6M6.5 20.5v-3.6h3.6",
  "M12 3.5l8.5 4.5-8.5 4.5-8.5-4.5zM3.5 12.5l8.5 4.5 8.5-4.5M3.5 16.5l8.5 4.5 8.5-4.5",
];

function Icon({ i, size, stroke }: { i: number; size: number; stroke: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[i]} />
    </svg>
  );
}

export function SolutionsOverview() {
  const [open, setOpen] = useState(0);
  const hoverTimer = useRef<number | undefined>(undefined);

  // A short hover intent, so sweeping the pointer across the row doesn't
  // set off a chain of half-finished expansions.
  const hoverOpen = (i: number) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpen(i), 110);
  };
  const cancelHover = () => window.clearTimeout(hoverTimer.current);
  useEffect(() => cancelHover, []);

  return (
    <section id="services" data-bg="sand" className="relative py-[120px]">
      <div className="mx-auto max-w-[1320px] px-5 desk:px-10">
        <SectionRule index="02" label="SOLUTIONS" aside={<span>SIX SOLUTIONS · ONE DECISION CYCLE</span>} />

        <div className="mt-12 mb-14 flex flex-col items-start justify-between gap-8 desk:flex-row desk:items-end">
          <SectionHeading>
            Insight, analytics
            <br />
            and strategy.
            <br />
            <span className="text-rust">Under one roof.</span>
          </SectionHeading>
          <p className="m-0 max-w-[420px] text-ink-3">
            Our services cover the full decision cycle, from understanding a market to planning and delivering
            growth. Engage one solution or an integrated programme.
          </p>
        </div>

        <div className="flex flex-col gap-2 desk:h-[660px] desk:flex-row" onMouseLeave={cancelHover}>
          {solutionTiles.map((c, i) => {
            const isOpen = i === open;
            return (
              <div
                key={c.title}
                data-open={isOpen}
                className="sol-tile relative min-w-0 overflow-hidden border"
                onMouseEnter={() => hoverOpen(i)}
              >
                {/* Photo across the top of the open tile, revealed by five ink
                    bands that retract one after another. */}
                <div className="sol-tile-img" aria-hidden="true">
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="(min-width: 900px) 480px, 100vw"
                    className="sol-tile-photo object-cover"
                  />
                  <span className="sol-tile-frame">
                    <span data-c="tl" />
                    <span data-c="tr" />
                    <span data-c="bl" />
                    <span data-c="br" />
                  </span>
                  <span className="sol-tile-strata">
                    {[0, 1, 2, 3, 4].map((b) => (
                      <span key={b} style={{ animationDelay: `${0.25 + b * 0.08}s` }} />
                    ))}
                  </span>
                </div>
                <span className="sol-tile-bar" aria-hidden="true" />

                {/* Collapsed: number, icon, vertical title and a plus. The whole tile is the button. */}
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  onFocus={() => setOpen(i)}
                  aria-label={`Show ${c.title}`}
                  aria-expanded={isOpen}
                  aria-hidden={isOpen}
                  tabIndex={isOpen ? -1 : 0}
                  data-open={isOpen}
                  className="sol-tile-closed relative z-[1] flex min-h-[120px] w-full cursor-pointer items-center gap-4 px-[18px] py-6 text-left text-ink desk:absolute desk:inset-0 desk:h-full desk:flex-col desk:items-start desk:justify-between max-desk:data-[open=true]:hidden"
                >
                  <span className="flex shrink-0 flex-col items-start gap-[18px] max-desk:flex-row max-desk:items-center max-desk:gap-3">
                    <span className="font-mono text-xs tracking-[0.08em] text-rust">{num(i)}</span>
                    <span className="sol-tile-icon">
                      <Icon i={i} size={24} stroke={1.7} />
                    </span>
                  </span>
                  <span className="sol-tile-title font-display text-lg leading-[1.12] font-bold uppercase wdth-104 max-desk:flex-1 desk:max-h-[300px] desk:[writing-mode:vertical-rl]">
                    {c.title}
                  </span>
                  <span className="sol-tile-plus" aria-hidden="true">
                    +
                  </span>
                </button>

                {/* Expanded: fades in once the tile has mostly widened. */}
                <div
                  inert={!isOpen}
                  data-open={isOpen}
                  className="sol-tile-open @container relative z-[1] flex flex-col px-[30px] pt-[26px] pb-7 text-paper desk:absolute desk:inset-y-0 desk:left-0 desk:w-[var(--sol-tile-open-w)] max-desk:data-[open=false]:hidden"
                >
                  <div className="absolute inset-x-[30px] top-[26px] flex items-center justify-between">
                    <span className="bg-ink/72 px-[9px] py-[5px] font-mono text-xs tracking-[0.08em] text-paper">
                      SOLUTION {num(i)} / 06
                    </span>
                    <span className="flex size-11 items-center justify-center bg-orange text-ink">
                      <Icon i={i} size={22} stroke={1.8} />
                    </span>
                  </div>
                  <h3 className="mt-[calc(var(--sol-tile-img-h)-22px)] font-display text-[min(28px,8.6cqi)] leading-[1.04] font-extrabold uppercase wdth-112">
                    {c.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-normal text-mist">{c.desc}</p>
                  <div className="mt-auto pt-6">
                    <ul className="m-0 grid list-none grid-cols-1 gap-x-5 p-0 @[340px]:grid-cols-2">
                      {c.tags.map((t) => (
                        <li
                          key={t}
                          className="flex items-baseline gap-2.5 border-t border-ink-3 py-2 text-sm leading-[1.35] text-mist"
                        >
                          <span className="size-1.5 shrink-0 -translate-y-0.5 bg-orange" aria-hidden="true" />
                          {t}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/solutions#${c.solution}`} className="sol-tile-explore">
                      Explore {c.short} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
          <a
            href="#contact"
            className="sol-tile-cta relative hidden min-w-0 flex-col justify-between overflow-hidden px-[22px] py-7 text-paper no-underline hover:text-paper desk:flex desk:flex-[1.6_1_0]"
          >
            <span className="sol-tile-cta-glow" aria-hidden="true" />
            <span className="eyebrow relative text-orange">REQUEST A PROPOSAL ↗</span>
            <span className="relative font-display text-lg leading-[1.15] font-extrabold uppercase wdth-104">
              Not sure where to start?
              <br />
              <span className="text-base font-semibold text-mist normal-case">
                Tell us the decision <span className="sol-tile-cta-arrow text-orange">→</span>
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
