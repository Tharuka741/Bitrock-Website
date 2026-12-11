// Placeholder wordmark until the official Bitrock logo is supplied.
// To swap: put the file in public/brand/ and replace the markup below with
//   <Image src="/brand/bitrock-logo.svg" alt="Bitrock" width={…} height={…} />

type LogoProps = {
  className?: string;
  /** Hide from assistive tech when used decoratively. */
  decorative?: boolean;
};

// Double chevron traced from the hero illustration.
export function ChevronMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 752 780" className={className} aria-hidden="true">
      <path d="M375 0 752 367v65H598L375 212 152 432H40L0 372Z" fill="currentColor" />
      <path d="M375 347 752 714v65H598L375 559 152 779H40L0 719Z" fill="currentColor" opacity=".7" />
    </svg>
  );
}

export function Logo({ className = "", decorative = false }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-[0.35em] font-display font-extrabold uppercase leading-none tracking-[0.02em] wdth-112 ${className}`}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": "Bitrock" })}
    >
      <ChevronMark className="h-[0.95em] w-auto text-orange" />
      <span>Bitrock</span>
    </span>
  );
}
