import { methods } from "@/content/solutions";
import { SectionRule } from "@/components/ui/SectionRule";

export function Methods() {
  return (
    <section data-bg="ink" className="relative overflow-x-clip py-[120px] text-paper">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#3A3834_1px,transparent_1px)] bg-size-[24px_24px] opacity-50"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1320px] px-5 desk:px-10">
        <SectionRule tone="dark" index="03" label="HOW WE GET TO THE ANSWER" aside={<span>METHODS · FRAMEWORKS</span>} />

        <h2 className="mt-12 mb-14 font-display text-[clamp(40px,5vw,72px)] leading-[0.98] font-extrabold tracking-[-0.01em] uppercase wdth-116">
          The right tool
          <br />
          for each question.
        </h2>

        <div className="grid grid-cols-1 gap-14 desk:grid-cols-2">
          {methods.map((group) => (
            <div key={group.label}>
              <h3 className="eyebrow mt-0 mb-[18px] font-normal text-orange">{group.label}</h3>
              <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
                {group.items.map((item) => (
                  <li key={item} className="border border-ink-3 px-4 py-2.5 text-base text-mist">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
