import { industries } from "@/content/home";
import { ButtonLink, SlideArrow } from "@/components/ui/ButtonLink";
import { SiteHeader } from "./SiteHeader";
import { CornerMarks } from "@/components/ui/CornerMarks";
import { ChevronDots } from "./ChevronDots";

function Marquee() {
  // Two copies of the list, so translating by -50% loops seamlessly.
  const items = [0, 1].flatMap((copy) =>
    industries.flatMap((name) => [
      <span key={`${copy}-${name}`}>{name}</span>,
      <span key={`${copy}-${name}-sep`} className="text-orange">
        ◆
      </span>,
    ]),
  );
  return (
    <div className="relative overflow-hidden border-t border-ink-3 py-[22px]">
      <p className="sr-only">Industries we cover: {industries.join(", ")}.</p>
      <div
        className="flex w-max animate-marquee gap-14 whitespace-nowrap font-display text-xl font-semibold text-stone wdth-110"
        aria-hidden="true"
      >
        {items}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" data-bg="ink" className="hero-fill relative overflow-x-clip text-paper">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(#2A2926_1px,transparent_1px),linear-gradient(90deg,#2A2926_1px,transparent_1px)] bg-size-[72px_72px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-[20%] -right-[10%] aspect-square w-[70%] bg-[radial-gradient(closest-side,rgba(245,137,43,0.16),rgba(245,137,43,0)_70%)]"
        aria-hidden="true"
      />

      <SiteHeader />

      <div className="relative mx-auto flex w-full max-w-[1320px] flex-col items-center gap-12 px-5 pt-[72px] pb-14 desk:my-auto desk:flex-row desk:px-10">
        <div className="w-full min-w-0 desk:flex-[1.6_1_0]">
          <div className="eyebrow inline-flex items-center gap-2.5 border border-ink-3 px-3.5 py-2 text-mist">
            <span className="block size-[7px] bg-orange" aria-hidden="true" />
            MARKET RESEARCH &amp; CORPORATE STRATEGY
          </div>
          <h1 className="mt-7 font-display text-[clamp(44px,5.4vw,78px)] font-extrabold uppercase leading-[0.96] tracking-[-0.015em] wdth-118">
            Pushing
            <br />
            limits.
            <br />
            <span className="bg-orange px-[0.14em] text-ink [box-decoration-break:clone]">Redefining</span>
            <br />
            standards.
          </h1>
          <p className="mt-7 max-w-[540px] text-xl leading-normal text-mist">
            Research-led strategy for better business decisions. We help businesses understand their markets,
            decide with confidence and plan their growth.
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <ButtonLink href="#contact">
              Request a proposal <SlideArrow />
            </ButtonLink>
            <ButtonLink href="#services" variant="ghost">
              Explore our solutions
            </ButtonLink>
          </div>
        </div>

        <div className="relative w-full max-w-[540px] min-w-[280px] desk:flex-[1_1_0]">
          <div
            data-chevron
            className="relative aspect-square w-full"
            role="img"
            aria-label="Data points gathering into the Bitrock chevron"
          >
            <ChevronDots />
            <CornerMarks inset="5%" />
            <div className="eyebrow absolute top-[9%] right-[8%] bg-mist px-2 py-1 text-[11px] text-ink">
              DATA → DIRECTION
            </div>
          </div>
          <div className="eyebrow mt-2 flex justify-between px-[4%] text-[11px] text-stone">
            <span>01 EVIDENCE</span>
            <span>02 INSIGHT</span>
            <span className="text-orange">03 ACTION</span>
          </div>
        </div>
      </div>

      <div className="eyebrow relative mx-auto flex w-full max-w-[1320px] items-center gap-4 px-5 pb-7 text-stone desk:px-10">
        <span>SCROLL</span>
        <span className="relative block h-7 w-px overflow-hidden bg-ink-3" aria-hidden="true">
          <span className="absolute top-0 left-0 block h-3 w-px animate-scroll-cue bg-orange" />
        </span>
        <span>TO SEE HOW WE WORK</span>
      </div>

      <Marquee />
    </section>
  );
}
