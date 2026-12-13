import Link from "next/link";
import { SiteHeader } from "@/components/home/SiteHeader";

export function CaseStudiesHero() {
  return (
    <section id="top" data-bg="ink" className="relative overflow-x-clip text-paper">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(#2A2926_1px,transparent_1px),linear-gradient(90deg,#2A2926_1px,transparent_1px)] bg-size-[72px_72px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-[40%] -right-[15%] aspect-square w-[55%] bg-[radial-gradient(closest-side,rgba(245,137,43,0.14),rgba(245,137,43,0)_70%)]"
        aria-hidden="true"
      />

      <SiteHeader />

      <div className="relative mx-auto max-w-[1320px] px-5 pt-14 pb-20 desk:px-10 desk:pt-16 desk:pb-24">
        <nav aria-label="Breadcrumb" className="eyebrow">
          <ol className="m-0 flex list-none gap-2.5 p-0">
            <li>
              <Link href="/" className="text-stone no-underline hover:text-paper">
                HOME
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate">
              /
            </li>
            <li aria-current="page" className="text-orange">
              CASE STUDIES
            </li>
          </ol>
        </nav>

        <div className="mt-8 flex flex-col gap-10 desk:flex-row desk:items-end desk:justify-between">
          <h1 className="m-0 font-display text-[clamp(44px,5.6vw,84px)] desk:whitespace-nowrap leading-[0.95] font-extrabold tracking-[-0.015em] uppercase wdth-118">
            Decisions,
            <br />
            backed by
            <br />
            <span className="bg-orange px-[0.1em] text-ink [box-decoration-break:clone]">evidence</span>.
          </h1>
          <p className="m-0 max-w-[440px] text-xl leading-normal text-mist min-h-[4lh] desk:mb-2">
            A selection of research, analytics and strategy engagements. Each one started with a real decision and
            ended with a plan.
          </p>
        </div>
      </div>
    </section>
  );
}
