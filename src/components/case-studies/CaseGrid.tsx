"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { caseStudies, featuredCase, type CaseStudy } from "@/content/case-studies";
import { PlaceholderFlag, SectionRule } from "@/components/ui/SectionRule";
import { HoverArrow, HoverFrame } from "@/components/ui/HoverMarks";

const ALL = "All";
const industries = [ALL, ...new Set(caseStudies.map((c) => c.industry))];

/** The headline result: big orange figure with its label. */
function Metric({ c, size }: { c: CaseStudy; size: "lg" | "xl" }) {
  return (
    <div>
      <div
        className={`font-display leading-[0.9] font-black whitespace-nowrap text-orange wdth-125 ${
          size === "xl" ? "text-[clamp(60px,6vw,88px)]" : "text-[clamp(52px,5vw,76px)]"
        }`}
      >
        {c.metric}
      </div>
      <div className="mt-2 max-w-[340px] text-[15px] leading-snug text-slate">{c.metricLabel}</div>
    </div>
  );
}

/** Full-width landscape treatment for the featured case. */
function FeaturedCard({ c }: { c: CaseStudy }) {
  return (
    <Link
      href={`/case-studies/${c.slug}`}
      className="photo-group group relative block text-ink no-underline hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-mist sm:aspect-[21/9]">
        <Image src={c.image} alt="" fill sizes="(min-width: 1320px) 1240px, 100vw" className="photo-zoom object-cover" />
        <span className="eyebrow absolute top-5 left-5 bg-orange px-2.5 py-1.5 text-[11px] text-ink">FEATURED</span>
        <HoverArrow />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 desk:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_auto] desk:gap-12">
        <div>
          <div className="eyebrow text-[11px] text-rust">
            {c.industry.toUpperCase()} · {c.service.toUpperCase()}
          </div>
          <h3 className="mt-3 font-display text-[clamp(28px,3vw,42px)] leading-[1.1] font-extrabold wdth-108 transition-colors group-hover:text-rust">
            {c.title}
          </h3>
        </div>
        <div className="desk:border-l desk:border-mist desk:pl-8">
          <div className="eyebrow text-[11px] text-slate">THE DECISION</div>
          <p className="mt-3 font-display text-xl leading-[1.35] font-semibold wdth-104">“{c.decision}”</p>
        </div>
        <Metric c={c} size="xl" />
      </div>
      <HoverFrame />
    </Link>
  );
}

/** Open, borderless case: photo on top, text straight on the page. */
function CaseCard({ c }: { c: CaseStudy }) {
  return (
    <Link
      href={`/case-studies/${c.slug}`}
      className="photo-group group relative flex h-full flex-col text-ink no-underline hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-mist">
        <Image src={c.image} alt="" fill sizes="(min-width: 900px) 50vw, 100vw" className="photo-zoom object-cover" />
        <HoverArrow />
      </div>

      <div className="eyebrow mt-6 text-[11px] text-rust">
        {c.industry.toUpperCase()} · {c.service.toUpperCase()}
      </div>
      <h3 className="mt-3 font-display text-[clamp(24px,2.3vw,30px)] leading-[1.15] font-bold wdth-106 transition-colors group-hover:text-rust">
        {c.title}
      </h3>
      <p className="mt-3 mb-8 text-[17px] text-slate">“{c.decision}”</p>

      <div className="mt-auto border-t border-mist pt-6">
        <Metric c={c} size="lg" />
      </div>
      <HoverFrame />
    </Link>
  );
}

export function CaseGrid() {
  const [industry, setIndustry] = useState(ALL);
  const all = industry === ALL;

  // "All" leads with the featured case at full width; a filtered view shows
  // every match (featured included) in the two-column grid.
  const shown = all
    ? caseStudies.filter((c) => c !== featuredCase)
    : caseStudies.filter((c) => c.industry === industry);

  return (
    <section data-bg="paper" className="relative mx-auto max-w-[1320px] px-5 pt-[120px] pb-[130px] desk:px-10">
      <SectionRule
        index="01"
        label="CASE STUDIES"
        aside={<PlaceholderFlag>DUMMY CASE STUDIES · REPLACE BEFORE LAUNCH</PlaceholderFlag>}
      />

      {/* One swipeable row on phones; wraps on wider screens. */}
      <div
        className="-mx-5 mt-12 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
        role="group"
        aria-label="Filter case studies by industry"
      >
        {industries.map((name) => {
          const on = name === industry;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={on}
              aria-controls="case-list"
              onClick={() => setIndustry(name)}
              className={`shrink-0 cursor-pointer border px-4 py-2.5 font-sans text-[15px] font-semibold whitespace-nowrap transition-colors ${
                on ? "border-ink bg-ink text-paper" : "border-rule bg-white text-ink hover:border-ink"
              }`}
            >
              {name}
            </button>
          );
        })}
      </div>

      <div id="case-list" className="mt-12">
        {all && (
          <div className="mb-20">
            <FeaturedCard c={featuredCase} />
          </div>
        )}
        <ul className="m-0 grid list-none grid-cols-1 gap-x-10 gap-y-20 p-0 sm:grid-cols-2 desk:gap-x-14">
          {shown.map((c) => (
            <li key={c.slug} className="min-w-0">
              <CaseCard c={c} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
