import type { ReactNode } from "react";

type SectionRuleProps = {
  index: string;
  label: string;
  aside?: ReactNode;
  tone?: "light" | "dark";
};

/** The numbered mono rule that opens every section. */
export function SectionRule({ index, label, aside, tone = "light" }: SectionRuleProps) {
  const dark = tone === "dark";
  return (
    <div
      className={`eyebrow flex flex-wrap justify-between gap-3 border-t pt-4 ${
        dark ? "border-slate text-stone" : "border-ink text-slate"
      }`}
    >
      <span>
        <span className={dark ? "text-orange" : "text-rust"}>{index}</span> — {label}
      </span>
      {aside}
    </div>
  );
}

/** Peach flag that marks sample / placeholder content. */
export function PlaceholderFlag({ children }: { children: ReactNode }) {
  return <span className="bg-peach px-2 py-0.5 text-rust">{children}</span>;
}
