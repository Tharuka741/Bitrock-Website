import { helpNeeds, solutions } from "@/content/solutions";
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
 * Four "I need to…" cards, each linking to its solutions. Hovering (or
 * focusing) a card turns it dark and fills its top bar orange (styles:
 * `.need-*` in globals.css).
 */
export function WhereWeHelp() {
  return (
    <section data-bg="paper" className="relative mx-auto max-w-[1320px] px-5 pt-[120px] pb-[110px] desk:px-10">
      <SectionRule index="01" label="WHERE WE HELP" aside={<span>FOUR NEEDS · SIX SOLUTIONS</span>} />

      <div className="my-12 flex flex-col items-start justify-between gap-8 desk:flex-row desk:items-end">
        <SectionHeading className="shrink-0">
          What do you
          <br />
          need to do?
        </SectionHeading>
        <p className="m-0 max-w-[440px] text-ink-3">
          Clients come to us with one of four needs. Each has its own solutions, so you only take on what you need.
        </p>
      </div>

      <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 xl:grid-cols-4">
        {helpNeeds.map((need, i) => (
          <li key={need.name} className="need-card @container">
            <div className="need-bar" aria-hidden="true" />
            <span className="need-big" aria-hidden="true">
              0{i + 1}
            </span>

            <span className="need-icon relative mt-7">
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
                {icons[need.icon]}
              </svg>
            </span>

            <h3 className="relative mt-7 mb-0">
              <span className="need-muted block font-mono text-[11px] font-normal tracking-[0.08em]">I NEED TO</span>
              <span className="mt-1.5 block font-display text-[min(30px,13cqi)] leading-[1.02] font-extrabold uppercase wdth-110">
                {need.name}
              </span>
            </h3>
            <p className="need-muted relative mt-2.5 mb-0 text-[15px] leading-normal">{need.line}</p>

            <div className="relative mt-auto flex flex-col gap-2 pt-8">
              {need.solutions.map((n) => (
                <a key={n} href={`#${solutions[n].id}`} className="need-chip">
                  <span className="need-chip-num font-mono text-[11px] tracking-[0.08em]">0{n + 1}</span>
                  <span className="min-w-0 flex-1">{solutions[n].title}</span>
                  <span className="need-chip-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-col items-start justify-between gap-6 border border-dashed border-stone px-7 py-[22px] desk:flex-row desk:items-center">
        <div className="flex flex-wrap items-baseline gap-x-[18px] gap-y-2">
          <span className="eyebrow text-rust">MORE THAN ONE NEED?</span>
          <span className="text-[17px] text-ink-3">
            Solutions can be combined into one programme, with one team and one plan. Only when it makes sense.
          </span>
        </div>
        <a
          href="#contact"
          className="shrink-0 border-b-2 border-orange pb-0.5 font-bold text-ink no-underline hover:text-rust"
        >
          Talk to us →
        </a>
      </div>
    </section>
  );
}
