"use client";

import { useState } from "react";
import { capabilities } from "@/content/home";
import { SectionRule } from "@/components/ui/SectionRule";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow } from "@/components/ui/ButtonLink";

const num = (i: number) => `0${i + 1}`;

export function Capabilities() {
  const [open, setOpen] = useState(0);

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

        <div className="flex flex-col gap-2 desk:h-[560px] desk:flex-row">
          {capabilities.map((c, i) =>
            i === open ? (
              <div
                key={c.title}
                className="relative flex min-w-0 flex-col justify-between gap-8 overflow-hidden bg-ink p-9 text-paper desk:flex-[4.2_1_0]"
              >
                <div
                  className="pointer-events-none absolute -top-[60px] -right-10 font-display text-[300px] leading-none font-black text-ink-2 wdth-125"
                  aria-hidden="true"
                >
                  {num(i)}
                </div>
                <div className="relative">
                  <div className="font-mono text-[13px] text-orange">{num(i)}/</div>
                  <h3 className="mt-4 max-w-[420px] font-display text-[34px] leading-[1.05] font-extrabold uppercase wdth-112">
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
                  <a
                    href="#contact"
                    className="mt-6 inline-flex gap-2.5 border-b-2 border-orange pb-0.5 font-bold text-orange no-underline hover:text-amber"
                  >
                    Explore {c.short} <Arrow />
                  </a>
                </div>
              </div>
            ) : (
              <button
                key={c.title}
                type="button"
                onClick={() => setOpen(i)}
                onMouseEnter={() => setOpen(i)}
                aria-label={`Show ${c.title}`}
                className="flex min-h-[120px] min-w-0 cursor-pointer flex-col items-start justify-between border border-mist bg-white px-[22px] py-7 text-left text-ink transition-colors hover:border-stone desk:flex-[1_1_0]"
              >
                <span className="font-mono text-[13px] text-slate">{num(i)}/</span>
                <span className="font-display text-[19px] leading-[1.15] font-bold uppercase wdth-104 desk:rotate-180 desk:[writing-mode:vertical-rl]">
                  {c.title}
                </span>
              </button>
            ),
          )}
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
