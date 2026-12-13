import { cycleStages, solutions } from "@/content/solutions";
import { SectionRule } from "@/components/ui/SectionRule";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = {
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M15.5 8.5l-2 5-5 2 2-5z" />
    </>
  ),
  trend: (
    <>
      <path d="M3.5 17.5l6-6 4 4 7-7.5" />
      <path d="M15 8h5.5v5.5" />
    </>
  ),
  cycle: (
    <>
      <path d="M19.5 12a7.5 7.5 0 0 1-13 5.1M4.5 12a7.5 7.5 0 0 1 13-5.1" />
      <path d="M17.5 3.5v3.6h-3.6M6.5 20.5v-3.6h3.6" />
    </>
  ),
};

/**
 * Four stage cards. Hovering a card turns it dark and fills the progress bar
 * up to that stage (styles: `.cyc-*` in globals.css).
 */
export function DecisionCycle() {
  return (
    <section data-bg="paper" className="relative mx-auto max-w-[1320px] px-5 pt-[120px] pb-[110px] desk:px-10">
      <SectionRule index="01" label="THE DECISION CYCLE" aside={<span>FOUR STAGES · SIX SOLUTIONS</span>} />

      <div className="my-12 flex flex-col items-start justify-between gap-8 desk:flex-row desk:items-end">
        <SectionHeading>
          Where we
          <br />
          fit in.
        </SectionHeading>
        <p className="m-0 max-w-[440px] text-lg text-ink-3">
          Every business decision moves through the same four stages. Our solutions map to each one, so you can bring
          us in wherever you are, or for the whole journey.
        </p>
      </div>

      <ol className="cyc m-0 grid list-none grid-cols-1 p-0 sm:grid-cols-2 desk:grid-cols-4">
        {cycleStages.map((stage, i) => (
          <li key={stage.name} className="cyc-stage">
            <div className="cyc-seg" aria-hidden="true">
              <span className="cyc-node">{i + 1}</span>
            </div>
            <span className="cyc-big" aria-hidden="true">
              0{i + 1}
            </span>

            <div className="relative mt-7 flex items-start justify-between">
              <span className="cyc-icon">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {icons[stage.icon]}
                </svg>
              </span>
              <span className="cyc-muted eyebrow text-[11px]">
                STAGE {i + 1} / {cycleStages.length}
              </span>
            </div>

            <h3 className="relative mt-7 mb-0 font-display text-[30px] leading-[1.02] font-extrabold uppercase wdth-110">
              {stage.name}
            </h3>
            <p className="cyc-muted relative mt-2.5 mb-0 text-[15px] leading-normal">{stage.line}</p>

            <div className="relative mt-auto flex flex-col gap-2 pt-8">
              {stage.solutions.map((n) => (
                <a key={n} href={`#${solutions[n].id}`} className="cyc-chip">
                  <span className="eyebrow text-[11px] text-rust">0{n + 1}</span>
                  <span className="min-w-0 flex-1">{solutions[n].title}</span>
                  <span className="cyc-chip-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
