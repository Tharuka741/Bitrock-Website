"use client";

import { useEffect, useRef, useState } from "react";
import { capabilities } from "@/content/home";
import { SectionRule } from "@/components/ui/SectionRule";
import { SectionHeading } from "@/components/ui/SectionHeading";

const num = (i: number) => `0${i + 1}`;

export function Capabilities() {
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
        <SectionRule index="02" label="CAPABILITIES" aside={<span>SIX CAPABILITIES · ONE DECISION CYCLE</span>} />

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
            growth. Engage one capability or an integrated programme.
          </p>
        </div>

        <div className="flex flex-col gap-2 desk:h-[560px] desk:flex-row" onMouseLeave={cancelHover}>
          {capabilities.map((c, i) => {
            const isOpen = i === open;
            return (
              <div
                key={c.title}
                data-open={isOpen}
                className="cap-tile relative min-w-0 overflow-hidden border"
                onMouseEnter={() => hoverOpen(i)}
              >
                {/* Collapsed: number + vertical title. The whole tile is the button. */}
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  onFocus={() => setOpen(i)}
                  aria-label={`Show ${c.title}`}
                  aria-hidden={isOpen}
                  tabIndex={isOpen ? -1 : 0}
                  className="cap-closed flex min-h-[120px] w-full cursor-pointer flex-col items-start justify-between px-[22px] py-7 text-left text-ink desk:absolute desk:inset-0 desk:h-full max-desk:data-[open=true]:hidden"
                  data-open={isOpen}
                >
                  <span className="font-mono text-[13px] text-slate">{num(i)}/</span>
                  <span className="font-display text-[19px] leading-[1.15] font-bold uppercase wdth-104 desk:rotate-180 desk:[writing-mode:vertical-rl]">
                    {c.title}
                  </span>
                </button>

                {/* Expanded: fades in once the tile has mostly widened. */}
                <div
                  inert={!isOpen}
                  data-open={isOpen}
                  className="cap-open @container flex flex-col justify-between gap-8 p-9 text-paper desk:absolute desk:inset-y-0 desk:left-0 desk:w-[var(--cap-open-w)] max-desk:data-[open=false]:hidden"
                >
                  <div
                    className="pointer-events-none absolute -top-[60px] -right-10 font-display text-[300px] leading-none font-black text-ink-2 wdth-125"
                    aria-hidden="true"
                  >
                    {num(i)}
                  </div>
                  <div className="relative">
                    <div className="font-mono text-[13px] text-orange">{num(i)}/</div>
                    <h3 className="mt-4 max-w-[420px] font-display text-[min(34px,8.6cqi)] leading-[1.05] font-extrabold uppercase wdth-112">
                      {c.title}
                    </h3>
                    <p className="mt-4 max-w-[440px] text-mist">{c.desc}</p>
                  </div>
                  <div className="relative">
                    <div className="eyebrow mb-3 text-stone">INCLUDES</div>
                    <ul className="m-0 flex max-w-[520px] list-none flex-wrap gap-2 p-0">
                      {c.tags.map((t) => (
                        <li key={t} className="border border-ink-3 px-3 py-1.5 text-sm text-mist">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
          <a
            href="#contact"
            className="hidden min-w-0 flex-col justify-between bg-orange px-[22px] py-7 text-ink no-underline hover:bg-amber hover:text-ink desk:flex desk:flex-[1.6_1_0]"
          >
            <span className="eyebrow">REQUEST A PROPOSAL ↗</span>
            <span className="font-display text-lg leading-[1.15] font-extrabold uppercase wdth-104">
              Not sure where to start?
              <br />
              <span className="text-base font-semibold normal-case">Tell us the decision →</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
