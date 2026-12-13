import Link from "next/link";
import { SiteHeader } from "@/components/home/SiteHeader";
import { solutions } from "@/content/solutions";

export function SolutionsHero() {
  return (
    <section id="top" data-bg="ink" className="hero-fill relative overflow-x-clip text-paper">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(#2A2926_1px,transparent_1px),linear-gradient(90deg,#2A2926_1px,transparent_1px)] bg-size-[72px_72px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-[40%] -right-[15%] aspect-square w-[55%] bg-[radial-gradient(closest-side,rgba(245,137,43,0.14),rgba(245,137,43,0)_70%)]"
        aria-hidden="true"
      />

      <SiteHeader />

      <div className="relative mx-auto flex w-full max-w-[1320px] flex-col gap-14 px-5 pt-14 pb-20 desk:my-auto desk:flex-row desk:items-end desk:gap-16 desk:px-10 desk:pt-16 desk:pb-24">
        <div className="min-w-0 desk:flex-[1.2_1_0]">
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
                SOLUTIONS
              </li>
            </ol>
          </nav>

          <h1 className="mt-8 mb-0 font-display text-[clamp(44px,5.6vw,84px)] leading-[0.95] font-extrabold tracking-[-0.015em] uppercase wdth-118">
            Six solutions.
            <br />
            <span className="bg-orange px-[0.1em] text-ink [box-decoration-break:clone]">One</span> decision
            <br />
            cycle.
          </h1>
          <p className="mt-7 mb-0 max-w-[540px] text-xl leading-normal text-mist">
            From understanding a market to planning and delivering growth. Engage one solution, or combine them into an
            integrated programme.
          </p>
        </div>

        <nav aria-label="Solutions" className="w-full min-w-0 desk:flex-[1_1_0]">
          <div className="eyebrow mb-3 text-stone">JUMP TO A SOLUTION</div>
          <ul className="m-0 list-none p-0">
            {solutions.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="grid grid-cols-[40px_minmax(0,1fr)] items-center gap-x-3.5 border-t border-ink-3 py-4 text-paper no-underline transition-[padding,color] duration-300 hover:pl-2.5 hover:text-orange sm:grid-cols-[48px_minmax(0,1fr)_auto]"
                >
                  <span className="eyebrow text-orange">0{i + 1}/</span>
                  <span className="text-[17px] leading-snug font-bold">{s.title}</span>
                  <span className="eyebrow hidden text-[11px] text-stone sm:block">{s.stage}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
