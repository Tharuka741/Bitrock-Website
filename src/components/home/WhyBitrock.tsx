import type { ReactNode } from "react";
import Image from "next/image";
import { benefits, problems } from "@/content/home";
import { SectionRule } from "@/components/ui/SectionRule";
import { CornerMarks } from "@/components/ui/CornerMarks";

const icons: Record<(typeof problems)[number]["icon"], ReactNode> = {
  question: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01" />
    </>
  ),
  "eye-off": (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <path d="M4 4l16 16" />
    </>
  ),
  document: (
    <>
      <rect x="5" y="3" width="14" height="18" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),
  "trend-down": (
    <>
      <path d="M3 7l6 6 4-4 8 8" />
      <path d="M21 11v6h-6" />
    </>
  ),
};

export function WhyBitrock() {
  return (
    <section data-bg="ink" data-dust className="relative overflow-x-clip pt-[120px] pb-[130px] text-paper">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#3A3834_1px,transparent_1px)] bg-size-[24px_24px] opacity-50"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1320px] px-5 desk:px-10">
        <SectionRule tone="dark" index="03" label="WHY BITROCK" aside={<span>THE PROBLEM · THE SHIFT</span>} />

        <h2 className="mt-14 max-w-[900px] font-display text-[clamp(36px,4.6vw,66px)] leading-[1.02] font-extrabold tracking-[-0.01em] wdth-112">
          Too many big decisions are still made on{" "}
          <span className="text-slate line-through decoration-orange decoration-4">instinct</span>.
        </h2>

        <div className="mt-16 grid grid-cols-1 border-t border-ink-3 desk:grid-cols-4">
          {problems.map((p, i) => (
            <div
              key={p.title}
              className={`pt-7 pb-2 max-desk:pb-7 desk:pr-7 ${i > 0 ? "desk:pl-7" : ""} ${
                i < problems.length - 1 ? "border-ink-3 max-desk:border-b desk:border-r" : ""
              }`}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F5892B" strokeWidth="1.6" aria-hidden="true">
                {icons[p.icon]}
              </svg>
              <h3 className="mt-[18px] font-display text-[22px] font-bold wdth-106">{p.title}</h3>
              <p className="mt-2 text-base text-stone">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="relative mx-auto mt-[140px] max-w-[1240px] overflow-hidden px-6 py-[120px] text-center">
          <Image
            src="/images/banner.jpg"
            alt=""
            fill
            sizes="(min-width: 1320px) 1240px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink/55" />
          <CornerMarks size={26} color="var(--color-slate)" />
          <p className="relative m-0 font-display text-[clamp(44px,6vw,88px)] leading-[0.98] font-extrabold tracking-[-0.015em] uppercase wdth-116">
            That&apos;s where
            <br />
            <span className="text-orange">Bitrock</span>
            <br />
            comes in.
          </p>
        </div>

        <div className="mt-[72px] grid grid-cols-1 gap-0.5 desk:grid-cols-3">
          {benefits.map((b) => {
            const front = b.inverted ? "bg-paper" : "bg-orange";
            const back = b.inverted ? "bg-orange" : "bg-paper";
            return (
              <div key={b.key} tabIndex={0} className={`flip-tile relative h-60 text-ink outline-none focus-visible:ring-2 focus-visible:ring-amber ${front}`}>
                <div className="flip-front absolute inset-0 flex flex-col justify-between p-8">
                  <span className={`font-mono text-xs ${b.inverted ? "text-rust" : ""}`}>{b.key}/</span>
                  <h3 className="font-display text-[32px] leading-[1.05] font-extrabold wdth-108">
                    {b.title[0]}
                    <br />
                    {b.title[1]}
                  </h3>
                </div>
                <div className={`flip-back absolute inset-0 flex flex-col justify-between p-8 ${back}`}>
                  <span className={`font-mono text-xs ${b.inverted ? "" : "text-rust"}`}>
                    {b.key}/ {b.title.join(" ").toUpperCase()}
                  </span>
                  <p className="text-[19px] leading-[1.45]">{b.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
