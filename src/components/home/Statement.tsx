import type { CSSProperties } from "react";
import { pillars, statement } from "@/content/home";
import { SectionRule } from "@/components/ui/SectionRule";

export function Statement() {
  const words = statement.split(" ");
  return (
    <section id="about" data-bg="paper" className="relative mx-auto max-w-[1320px] px-5 pt-[140px] pb-[120px] desk:px-10">
      <div className="mb-14">
        <SectionRule index="01" label="WHO WE ARE" aside={<span>EVIDENCE · INSIGHT · ACTION</span>} />
      </div>

      {/* Each word darkens as it scrolls through the viewport (scroll-driven CSS). */}
      <p className="m-0 max-w-[1100px] font-display text-[clamp(32px,4.2vw,60px)] font-semibold leading-[1.12] tracking-[-0.01em] wdth-106">
        {words.map((w, i) => (
          <span
            key={i}
            className="reveal-word"
            style={{ animationRange: `entry ${10 + i * 1.6}% cover ${30 + i * 1.6}%` } as CSSProperties}
          >
            {w}{" "}
          </span>
        ))}
      </p>

      <div className="mt-24 grid grid-cols-1 border-t border-mist desk:grid-cols-3">
        {pillars.map((p, i) => (
          <div
            key={p.tag}
            className={`pt-8 max-desk:pb-8 desk:pr-8 ${i > 0 ? "desk:pl-8" : ""} ${
              i < pillars.length - 1 ? "max-desk:border-b desk:border-r border-mist" : ""
            }`}
          >
            <div className="h-[3px] w-8 bg-orange" />
            <div className="eyebrow mt-[18px] text-rust">{p.tag}</div>
            <div className="mt-1.5 font-display text-[26px] font-bold wdth-108">{p.title}</div>
            <p className="mt-2.5 max-w-[340px] text-slate">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
