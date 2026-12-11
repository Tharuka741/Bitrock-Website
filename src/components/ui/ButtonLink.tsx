import type { ReactNode } from "react";

type Variant = "primary" | "ghost" | "underline";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "sm" | "md";
  className?: string;
};

const variants: Record<Variant, string> = {
  primary: "bg-orange text-ink hover:bg-amber hover:text-ink font-bold",
  ghost: "border border-slate text-paper hover:border-paper hover:text-paper font-semibold",
  underline: "border-b-2 border-orange pb-0.5 font-bold text-rust hover:text-ink",
};

const sizes = {
  sm: "px-[22px] py-[13px] text-[15px]",
  md: "px-7 py-[17px] text-base",
};

export function ButtonLink({ href, children, variant = "primary", size = "md", className = "" }: ButtonLinkProps) {
  const pad = variant === "underline" ? "" : sizes[size];
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2.5 whitespace-nowrap no-underline transition-colors ${variants[variant]} ${pad} ${className}`}
    >
      {children}
    </a>
  );
}

export function Arrow({ children = "→" }: { children?: string }) {
  return <span aria-hidden="true">{children}</span>;
}
