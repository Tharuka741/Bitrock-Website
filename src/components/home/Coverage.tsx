"use client";

import { useState } from "react";
import { industryDetails, regions } from "@/content/home";
import { SectionRule } from "@/components/ui/SectionRule";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Coverage() {
  const [selected, setSelected] = useState(0);
  const cur = industryDetails[selected];

  return (
    <section id="coverage" data-bg="paper" className="mx-auto max-w-[1320px] px-5 pt-[130px] pb-[120px] desk:px-10">
      <SectionRule index="06" label="INDUSTRIES & REGIONS" aside={<span>9 INDUSTRIES · 4 REGIONS</span>} />
      <SectionHeading className="my-12">
        Where we
        <br />
        go deep.
      </SectionHeading>

      <div className="flex flex-col items-stretch gap-12 desk:flex-row">
        <div className="min-w-0 desk:flex-[1.1_1_0]">
          <div className="eyebrow mb-4 text-slate" id="industry-picker-label">
            PICK AN INDUSTRY
          </div>
          <div className="flex flex-wrap gap-2.5" role="group" aria-labelledby="industry-picker-label">
            {industryDetails.map((d, i) => {
              const on = i === selected;
              return (
                <button
                  key={d.name}
                  type="button"
                  aria-pressed={on}
                  aria-controls="industry-detail"
                  onClick={() => setSelected(i)}
                  className={`cursor-pointer border px-[18px] py-3 font-sans text-base font-semibold transition-colors ${
                    on ? "border-ink bg-ink text-paper" : "border-rule bg-white text-ink hover:border-ink"
                  }`}
                >
                  {d.name}
                </button>
              );
            })}
          </div>

          <div className="mt-12 border-t border-mist pt-6">
            <div className="eyebrow mb-4 text-slate">REGIONS WE COVER</div>
            <ul className="m-0 grid list-none grid-cols-1 p-0 desk:grid-cols-2">
              {regions.map((r, i) => (
                <li
                  key={r.name}
                  className={`flex justify-between border-b border-mist py-3.5 font-bold ${i % 2 === 1 ? "desk:pl-6" : ""}`}
                >
                  <span>{r.name}</span>
                  {r.note && <span className="font-mono text-xs font-normal text-rust">{r.note}</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          id="industry-detail"
          aria-live="polite"
          className="relative min-w-0 flex-[1_1_0] overflow-hidden bg-ink p-10 text-paper"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(#2A2926_1px,transparent_1px),linear-gradient(90deg,#2A2926_1px,transparent_1px)] bg-size-[40px_40px]"
            aria-hidden="true"
          />
          <div className="relative">
            <div className="eyebrow text-orange">IND-0{selected + 1} · SELECTED</div>
            <h3 className="mt-3.5 font-display text-[40px] leading-[1.05] font-extrabold uppercase wdth-112">{cur.name}</h3>
            <p className="mt-4 text-lg text-mist">“{cur.q}”</p>
            <div className="eyebrow mt-8 mb-3 text-stone">CLIENTS USUALLY ASK US FOR</div>
            <ul className="m-0 list-none p-0">
              {cur.asks.map((a) => (
                <li key={a} className="flex justify-between border-t border-ink-3 py-3.5 text-lg font-bold">
                  <span>{a}</span>
                  <span className="text-orange" aria-hidden="true">
                    →
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
