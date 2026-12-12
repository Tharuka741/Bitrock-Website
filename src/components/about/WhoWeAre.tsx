import { whoWeAre } from "@/content/about";
import { SectionRule } from "@/components/ui/SectionRule";
import { PhotoStrip } from "./PhotoStrip";

export function WhoWeAre() {
  return (
    <section data-bg="paper" className="relative mx-auto max-w-[1320px] px-5 pt-[130px] pb-[120px] desk:px-10">
      <SectionRule index="01" label="WHO WE ARE" aside={<span>EVIDENCE · INSIGHT · ACTION</span>} />

      <div className="mt-14 grid grid-cols-1 gap-10 desk:grid-cols-2 desk:gap-16">
        <h2 className="m-0 font-display text-[clamp(32px,3.6vw,52px)] leading-[1.1] font-bold tracking-[-0.01em] wdth-106">
          {whoWeAre.lead}
        </h2>
        <div className="flex flex-col gap-6">
          {whoWeAre.body.map((p) => (
            <p key={p.slice(0, 24)} className="m-0 text-lg leading-[1.6] text-ink-3">
              {p}
            </p>
          ))}
        </div>
      </div>

      <PhotoStrip photos={whoWeAre.photos} />
    </section>
  );
}
