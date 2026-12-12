import { PlaceholderFlag, SectionRule } from "@/components/ui/SectionRule";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounters } from "@/components/home/StatCounters";

export function AboutStats() {
  return (
    <section data-bg="paper" className="relative mx-auto max-w-[1320px] px-5 pt-[130px] pb-[130px] desk:px-10">
      <SectionRule
        index="04"
        label="BY THE NUMBERS"
        aside={<PlaceholderFlag>SAMPLE FIGURES · REPLACE WITH REAL NUMBERS BEFORE LAUNCH</PlaceholderFlag>}
      />

      <div className="mt-12 mb-14 flex flex-col items-start justify-between gap-8 desk:flex-row desk:items-end">
        <SectionHeading>
          What it
          <br />
          adds up to.
        </SectionHeading>
        <p className="m-0 max-w-[420px] text-ink-3">
          The work so far, across research, analytics and strategy engagements in South Asia.
        </p>
      </div>

      <StatCounters />
    </section>
  );
}
