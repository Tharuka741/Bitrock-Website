import type { ReactNode } from "react";

type SectionHeadingProps = {
  children: ReactNode;
  className?: string;
};

/** Condensed uppercase display heading used by the light sections. */
export function SectionHeading({ children, className = "" }: SectionHeadingProps) {
  return (
    <h2
      className={`m-0 font-display text-[clamp(40px,5vw,72px)] font-extrabold uppercase leading-[0.98] tracking-[-0.01em] wdth-116 ${className}`}
    >
      {children}
    </h2>
  );
}
