import type { ReactNode } from "react";

type Variant = "primary" | "dark" | "ghost" | "underline";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "sm" | "md";
  className?: string;
};

const variants: Record<Variant, string> = {
  // Wipe buttons: colours and hover live in globals.css (.btn-wipe).
  primary: "btn-wipe",
  dark: "btn-wipe btn-wipe-dark",
  ghost: "btn-wipe btn-wipe-ghost",
  underline: "border-b-2 border-orange pb-0.5 font-bold text-rust hover:text-ink",
};

const sizes = {
  sm: "px-[22px] py-[13px] text-[15px]",
  md: "px-7 py-[17px] text-base",
};

// Wipe buttons have a 1.5px outline, so 1.5px less padding keeps the old size
// (md keeps its height: the hero pair used to be 60px).
const wipeSizes = {
  sm: "px-[20.5px] py-[11.5px] text-[15px]",
  md: "px-[26.5px] py-[17px] text-base",
};

export function ButtonLink({ href, children, variant = "primary", size = "md", className = "" }: ButtonLinkProps) {
  const wipe = variant !== "underline";
  const pad = variant === "underline" ? "" : wipe ? wipeSizes[size] : sizes[size];
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2.5 whitespace-nowrap no-underline ${wipe ? "" : "transition-colors"} ${variants[variant]} ${pad} ${className}`}
    >
      {children}
    </a>
  );
}

export function Arrow({ children = "→" }: { children?: string }) {
  return <span aria-hidden="true">{children}</span>;
}

/** Arrow that slides out and back in when its `.btn-wipe` button is hovered. */
export function SlideArrow() {
  return (
    <span className="btn-arrow" aria-hidden="true">
      <i>→</i>
      <i>→</i>
    </span>
  );
}
