import Image from "next/image";
import { engagementModels, steps } from "@/content/home";
import { PlaceholderFlag, SectionRule } from "@/components/ui/SectionRule";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounters } from "./StatCounters";

export function Process() {
  return (
    <section id="approach" data-bg="paper" className="mx-auto max-w-[1320px] px-5 pt-[130px] pb-[120px] desk:px-10">
      <SectionRule index="04" label="HOW WE WORK" aside={<span>FIVE STEPS · EVERY ENGAGEMENT</span>} />

      <div className="mt-12 mb-14 flex flex-col items-start justify-between gap-8 desk:flex-row desk:items-end">
        <SectionHeading>
          From evidence
          <br />
          to action.
        </SectionHeading>
        <p className="m-0 max-w-[440px] text-ink-3">
          Every engagement follows the same disciplined path, so you know what to expect and every recommendation can
          be traced back to evidence.
        </p>
      </div>

      <ol className="m-0 flex list-none flex-col gap-1.5 p-0 desk:h-[540px] desk:flex-row">
        {steps.map((s) => (
          <li
            key={s.n}
            className="photo-group relative min-h-[300px] min-w-0 flex-[1_1_0] overflow-hidden bg-ink-3 text-paper"
          >
            <Image src={s.image} alt="" fill sizes="(min-width: 900px) 40vw, 100vw" className="photo-bw object-cover" />
            <div className="absolute inset-0 bg-ink/55" />
            <div className="absolute inset-0 flex flex-col justify-between p-7">
              <span className="eyebrow font-bold text-paper">STEP {s.n}</span>
              <div>
                <div className="font-display text-[110px] leading-[0.85] font-black text-orange wdth-125" aria-hidden="true">
                  {s.n}
                </div>
                <h3 className="mt-3.5 font-display text-[28px] font-extrabold wdth-108">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-normal font-semibold text-paper">{s.body}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="eyebrow mt-[72px] flex flex-wrap justify-between gap-3 text-slate">
        <span className="text-rust">WHAT IT ADDS UP TO</span>
        <PlaceholderFlag>SAMPLE FIGURES · REPLACE WITH REAL NUMBERS BEFORE LAUNCH</PlaceholderFlag>
      </div>
      <StatCounters />

      <div className="mt-[72px] grid grid-cols-1 items-start gap-6 border-t border-mist pt-7 desk:grid-cols-[200px_repeat(3,minmax(0,1fr))]">
        <div className="eyebrow text-rust">WAYS TO ENGAGE</div>
        {engagementModels.map((m) => (
          <div key={m.title}>
            <div className="text-lg font-bold">{m.title}</div>
            <div className="text-[15px] text-slate">{m.body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
