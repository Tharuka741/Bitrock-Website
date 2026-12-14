"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { solutions } from "@/content/solutions";
import { SectionRule } from "@/components/ui/SectionRule";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Arrow, ButtonLink, SlideArrow } from "@/components/ui/ButtonLink";

const letters = "ABCDEFGHIJ";

/**
 * One solution open at a time; all start closed. Any link on the page to
 * `#<solution id>` (hero index, "Where we help" chips, footer) opens that
 * solution and scrolls to it. When jumping, the previously open panel closes
 * instantly (it is usually off screen), so the target's position is final
 * before the scroll starts; the target itself still animates open.
 */
export function SolutionsAccordion() {
  const [open, setOpen] = useState(-1);
  const [instant, setInstant] = useState(-1);
  const openRef = useRef(open);
  const items = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  const jumpTo = useCallback((i: number, behavior: ScrollBehavior) => {
    const item = items.current[i];
    if (!item) return;
    flushSync(() => {
      setInstant(openRef.current);
      setOpen(i);
    });
    openRef.current = i;
    // Land below the sticky header (its height is the html scroll padding).
    const headerH = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const top = item.getBoundingClientRect().top + window.scrollY - headerH - 24;
    window.scrollTo({ top, behavior });
    requestAnimationFrame(() => setInstant(-1));
  }, []);

  useEffect(() => {
    const indexOf = (hash: string) => solutions.findIndex((s) => `#${s.id}` === hash);

    const initial = indexOf(window.location.hash);
    if (initial !== -1) requestAnimationFrame(() => jumpTo(initial, "instant"));

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement)) return;
      if (a.pathname !== window.location.pathname) return;
      const i = indexOf(a.hash);
      if (i === -1) return;
      e.preventDefault();
      e.stopPropagation();
      history.replaceState(null, "", a.hash);
      jumpTo(i, "smooth");
    };
    // A hash typed into the address bar (same page, no reload).
    const onHash = () => {
      const i = indexOf(window.location.hash);
      if (i !== -1) jumpTo(i, "instant");
    };

    // Capture phase, so this runs before next/link handles footer links.
    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", onHash);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", onHash);
    };
  }, [jumpTo]);

  return (
    <section data-bg="sand" className="relative pt-[110px] pb-[120px]">
      <div className="mx-auto max-w-[1320px] px-5 desk:px-10">
        <SectionRule index="02" label="OUR SOLUTIONS" aside={<span>ENGAGE ONE OR COMBINE THEM</span>} />

        <div className="mt-12 mb-10 flex flex-col items-start justify-between gap-8 desk:flex-row desk:items-end">
          <SectionHeading>
            What we
            <br />
            deliver.
          </SectionHeading>
          <p className="m-0 max-w-[440px] text-lg text-ink-3">
            Each solution stands on its own, and they&apos;re built to work together. Open one to see what&apos;s
            included and how a typical engagement runs.
          </p>
        </div>

        <div className="border-b border-rule">
          {solutions.map((s, i) => {
            const isOpen = open === i;
            const n = `0${i + 1}`;
            return (
              <div
                key={s.id}
                id={s.id}
                ref={(el) => {
                  items.current[i] = el;
                }}
                data-instant={instant === i || undefined}
                className="border-t border-rule"
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${s.id}-panel`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="sol-head grid w-full cursor-pointer grid-cols-[40px_minmax(0,1fr)_44px] items-center gap-4 border-0 bg-transparent py-8 text-left font-[inherit] text-inherit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange desk:grid-cols-[96px_minmax(0,1fr)_auto_56px] desk:gap-8 desk:py-10"
                  >
                    <span className="eyebrow text-rust">{n}</span>
                    <span className="min-w-0">
                      <span className="sol-title block font-display text-[clamp(30px,4.4vw,64px)] leading-[0.98] font-extrabold tracking-[-0.02em] uppercase wdth-112">
                        {s.title}
                      </span>
                      <span className="mt-3.5 flex flex-wrap items-baseline gap-x-3.5 gap-y-2">
                        <span className="text-lg text-ink-3">{s.tagline}</span>
                        <span className="eyebrow border border-rule px-2 py-0.5 text-[11px] text-slate">{s.stage}</span>
                      </span>
                    </span>
                    <span
                      className="sol-thumb relative hidden h-40 overflow-hidden bg-ink-2 desk:block"
                      aria-hidden="true"
                    >
                      <Image src={s.image} alt="" fill sizes="260px" className="sol-thumb-img object-cover" />
                    </span>
                    <span
                      className="sol-arrow flex size-11 items-center justify-center rounded-full desk:size-14"
                      aria-hidden="true"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </button>
                </h3>

                <div
                  id={`${s.id}-panel`}
                  role="region"
                  aria-label={s.title}
                  data-open={isOpen}
                  inert={!isOpen}
                  className="sol-panel"
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="sol-panel-inner flex flex-col gap-10 pt-2 pb-14 desk:flex-row desk:items-stretch desk:gap-16 desk:pl-[128px]">
                      <div className="flex min-w-0 flex-1 flex-col">
                        <p className="mt-5 mb-0 max-w-[520px] text-[19px] leading-[1.55] text-ink-3">{s.intro}</p>
                        <div className="eyebrow mt-8 text-slate">WHAT WE DELIVER</div>
                        <ul className="mt-3 mb-0 grid list-none grid-cols-1 gap-x-7 p-0 sm:grid-cols-2">
                          {s.deliverables.map((d, k) => (
                            <li key={d} className="grid grid-cols-[30px_minmax(0,1fr)] gap-2 border-t border-mist py-3.5">
                              <span className="eyebrow text-rust">{letters[k]}.</span>
                              <span className="text-base">{d}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-auto flex flex-wrap items-center gap-5 pt-9">
                          <ButtonLink href="#contact" variant="dark" size="sm">
                            Request a proposal <SlideArrow />
                          </ButtonLink>
                          <ButtonLink href="/case-studies" variant="underline">
                            Related case studies <Arrow />
                          </ButtonLink>
                        </div>
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col gap-4">
                        <div className="relative min-h-[260px] flex-1 overflow-hidden bg-ink-2 desk:min-h-[420px]">
                          <Image src={s.image} alt="" fill sizes="(min-width: 900px) 45vw, 100vw" className="object-cover" />
                        </div>
                        <div className="flex flex-col gap-3 bg-ink px-7 py-6 text-paper sm:flex-row sm:items-start sm:gap-5">
                          <span className="eyebrow flex-none pt-[3px] text-orange">
                            TYPICAL
                            <br className="hidden sm:block" /> ENGAGEMENT
                          </span>
                          <span>
                            <span className="block text-lg font-bold">{s.engagement.title}</span>
                            <span className="mt-1 block text-[15px] text-stone">{s.engagement.body}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
