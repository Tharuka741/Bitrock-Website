import Image from "next/image";
import Link from "next/link";
import { aboutHero } from "@/content/about";
import { SiteHeader } from "@/components/home/SiteHeader";

/** Two opposite crop marks (top-left, bottom-right) framing the photo. */
function FrameMarks() {
  const mark = "pointer-events-none absolute block size-7 border-stone";
  return (
    <>
      <span aria-hidden="true" className={`${mark} -top-3 -left-3 border-t-2 border-l-2`} />
      <span aria-hidden="true" className={`${mark} -right-3 -bottom-3 border-r-2 border-b-2`} />
    </>
  );
}

export function AboutHero() {
  return (
    <section id="top" data-bg="ink" className="hero-fill relative overflow-x-clip text-paper">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(#2A2926_1px,transparent_1px),linear-gradient(90deg,#2A2926_1px,transparent_1px)] bg-size-[72px_72px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-[30%] -right-[15%] aspect-square w-[60%] bg-[radial-gradient(closest-side,rgba(245,137,43,0.14),rgba(245,137,43,0)_70%)]"
        aria-hidden="true"
      />

      <SiteHeader />

      <div className="relative mx-auto flex w-full max-w-[1320px] flex-col gap-16 px-5 pt-14 pb-24 desk:my-auto desk:flex-row desk:items-center desk:gap-12 desk:px-10 desk:pt-10 desk:pb-28">
        <div className="min-w-0 desk:flex-[1.35_1_0]">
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
                ABOUT
              </li>
            </ol>
          </nav>

          <h1 className="mt-8 font-display text-[clamp(44px,5.6vw,84px)] leading-[0.95] font-extrabold tracking-[-0.015em] uppercase wdth-118">
            We turn
            <br />
            evidence
            <br />
            into
            <br />
            <span className="bg-orange px-[0.1em] text-ink [box-decoration-break:clone]">direction</span>.
          </h1>

          <p className="mt-9 max-w-[520px] text-xl leading-normal text-mist">{aboutHero.intro}</p>
        </div>

        <div className="relative w-full max-w-[520px] min-w-0 desk:max-w-none desk:flex-[1_1_0]">
          <div className="relative aspect-[4/5] overflow-hidden bg-ink-2">
            <Image
              src={aboutHero.image.src}
              alt="The Bitrock team at work"
              fill
              priority
              sizes="(min-width: 900px) 40vw, 100vw"
              className="object-cover sepia-[0.25] saturate-[0.85]"
            />
            <div className="absolute inset-0 bg-ink/20" aria-hidden="true" />
            <div className="eyebrow absolute bottom-4 left-4 bg-ink px-3 py-2 text-[11px] text-paper">
              {aboutHero.image.tag}
            </div>
          </div>
          <FrameMarks />
        </div>
      </div>
    </section>
  );
}
