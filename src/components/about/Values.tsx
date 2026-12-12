import { values } from "@/content/about";
import { SectionRule } from "@/components/ui/SectionRule";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Values() {
  return (
    <section data-bg="sand" className="relative py-[120px]">
      <div className="mx-auto max-w-[1320px] px-5 desk:px-10">
        <SectionRule index="03" label="WHAT WE STAND FOR" aside={<span>FOUR PRINCIPLES</span>} />

        <SectionHeading className="mt-12 mb-14">
          How we
          <br />
          work with you.
        </SectionHeading>

        <ol className="m-0 list-none border-t border-ink p-0">
          {values.map((v, i) => (
            <li
              key={v.title}
              className="grid grid-cols-[64px_minmax(0,1fr)] items-baseline gap-x-5 gap-y-2 border-b border-rule py-8 desk:grid-cols-[180px_minmax(0,1fr)_minmax(0,1fr)] desk:gap-x-8 desk:py-10"
            >
              <span
                className="row-span-2 font-display text-[44px] leading-none font-black text-orange wdth-125 desk:row-span-1 desk:pl-4 desk:text-[64px]"
                aria-hidden="true"
              >
                0{i + 1}
              </span>
              <h3 className="m-0 font-display text-[24px] leading-[1.15] font-bold wdth-108 desk:text-[30px]">{v.title}</h3>
              <p className="m-0 text-lg text-slate">{v.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
