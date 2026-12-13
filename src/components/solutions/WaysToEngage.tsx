import { engagementModels } from "@/content/solutions";
import { SectionRule } from "@/components/ui/SectionRule";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WaysToEngage() {
  return (
    <section data-bg="paper" className="relative mx-auto max-w-[1320px] px-5 pt-[120px] pb-[130px] desk:px-10">
      <SectionRule index="04" label="WAYS TO ENGAGE" aside={<span>THREE MODELS</span>} />

      <SectionHeading className="my-12">
        Work with us
        <br />
        your way.
      </SectionHeading>

      <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 desk:grid-cols-3">
        {engagementModels.map((m, i) => {
          const dark = i === 1;
          return (
            <li
              key={m.title}
              className={`flex min-h-[260px] flex-col gap-3.5 p-9 ${
                dark ? "bg-ink text-paper" : "border border-mist bg-white"
              }`}
            >
              <span className={`eyebrow ${dark ? "text-orange" : "text-rust"}`}>{"ABC"[i]}/</span>
              <h3 className="m-0 font-display text-[30px] leading-[1.05] font-extrabold uppercase wdth-108">{m.title}</h3>
              <p className={`m-0 ${dark ? "text-stone" : "text-slate"}`}>{m.body}</p>
              <span className={`eyebrow mt-auto text-[11px] ${dark ? "text-stone" : "text-slate"}`}>
                BEST FOR · {m.bestFor}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
