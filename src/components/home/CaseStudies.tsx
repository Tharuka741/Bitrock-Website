import Image from "next/image";
import { caseStudies, featuredCase } from "@/content/home";
import { PlaceholderFlag, SectionRule } from "@/components/ui/SectionRule";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow, ButtonLink } from "@/components/ui/ButtonLink";

export function CaseStudies() {
  return (
    <section id="work" data-bg="sand" className="relative py-[120px]">
      <div className="mx-auto max-w-[1320px] px-5 desk:px-10">
        <SectionRule
          index="05"
          label="CASE STUDIES"
          aside={<PlaceholderFlag>DUMMY CASE STUDIES · REPLACE BEFORE LAUNCH</PlaceholderFlag>}
        />
        <div className="my-12 flex flex-col items-start justify-between gap-8 desk:flex-row desk:items-end">
          <SectionHeading>
            Shaped around
            <br />
            a decision.
          </SectionHeading>
          <ButtonLink href="#work" variant="underline">
            All case studies <Arrow />
          </ButtonLink>
        </div>

        <div className="flex flex-col items-stretch gap-8 desk:flex-row">
          <a
            href="#work"
            className="relative block min-h-[560px] min-w-0 flex-[1_1_0] overflow-hidden bg-ink text-paper no-underline hover:text-paper"
          >
            <Image src={featuredCase.image} alt="" fill sizes="(min-width: 900px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-ink/45" />
            <div className="absolute inset-0 flex flex-col justify-between p-9">
              <div className="eyebrow flex justify-between">
                <span>{featuredCase.meta}</span>
                <span className="flex size-9 items-center justify-center bg-orange text-lg text-ink" aria-hidden="true">
                  ↗
                </span>
              </div>
              <div>
                <div className="font-display text-[96px] leading-[0.9] font-extrabold text-orange wdth-120">
                  {featuredCase.metric}
                </div>
                <div className="mt-1.5 text-mist">{featuredCase.metricLabel}</div>
                <h3 className="mt-[22px] max-w-[520px] font-display text-[28px] leading-[1.15] font-bold wdth-106">
                  {featuredCase.title}
                </h3>
              </div>
            </div>
          </a>

          <ul className="m-0 flex min-w-0 flex-[1_1_0] list-none flex-col p-0">
            {caseStudies.map((c, i) => (
              <li key={c.title}>
                <a
                  href="#work"
                  className={`case-row grid grid-cols-[96px_minmax(0,1fr)_24px] items-center gap-5 border-t border-rule py-[26px] text-ink no-underline hover:text-ink desk:grid-cols-[130px_minmax(0,1fr)_24px] ${
                    i === caseStudies.length - 1 ? "border-b" : ""
                  }`}
                >
                  <span className="font-mono text-xs text-slate">
                    {c.sector}
                    <br />
                    {c.year}
                  </span>
                  <span>
                    <span className="block font-display text-[21px] leading-[1.25] font-bold wdth-104">{c.title}</span>
                    <span className="mt-1 block text-sm text-slate">{c.type}</span>
                  </span>
                  <span className="text-xl text-orange" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
