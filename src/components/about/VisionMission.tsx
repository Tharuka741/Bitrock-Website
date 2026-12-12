import { mission, vision } from "@/content/about";
import { SectionRule } from "@/components/ui/SectionRule";

const statements = [
  { key: "VISION", sub: "WHERE WE'RE HEADED", text: vision },
  { key: "MISSION", sub: "WHAT WE DO EVERY DAY", text: mission },
];

export function VisionMission() {
  return (
    <section data-bg="ink" className="relative overflow-x-clip pt-[120px] pb-[130px] text-paper">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#3A3834_1px,transparent_1px)] bg-size-[24px_24px] opacity-50"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1320px] px-5 desk:px-10">
        <SectionRule tone="dark" index="02" label="VISION & MISSION" aside={<span>WHY WE EXIST · HOW WE GET THERE</span>} />

        <div className="mt-14 grid grid-cols-1 gap-2 desk:grid-cols-2">
          {statements.map((s, i) => (
            <article
              key={s.key}
              className={`flex flex-col justify-between gap-12 p-8 desk:min-h-[420px] desk:p-12 ${
                i === 0 ? "border border-ink-3 bg-ink-2" : "bg-orange text-ink"
              }`}
            >
              <div>
                <span className={`eyebrow text-[11px] ${i === 0 ? "text-stone" : "text-ink/70"}`}>
                  0{i + 1} · {s.sub}
                </span>
                <h2 className="m-0 mt-4 font-display text-[clamp(40px,4.4vw,64px)] leading-none font-black uppercase wdth-125">
                  {s.key}
                </h2>
              </div>
              <div>
                <div className={`h-[3px] w-10 ${i === 0 ? "bg-orange" : "bg-ink"}`} aria-hidden="true" />
                <p className="m-0 mt-6 max-w-[520px] font-display text-[clamp(24px,2.3vw,32px)] leading-[1.2] font-semibold wdth-106">
                  {s.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
