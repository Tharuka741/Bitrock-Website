import Image from "next/image";

// Bitrock logos live in public/logos/ as 500×500 PNGs with transparent
// padding. Each variant crops to its artwork box, so the element's size is
// the logo itself. If a file is replaced, re-measure its crop.
const LOGOS = {
  /** Wordmark: header and small footer logo. */
  main: { src: "/logos/main-logo.png", crop: { x: 34, y: 216, w: 426, h: 71 } },
} as const;

const SOURCE_SIZE = 500;

type LogoProps = {
  variant?: keyof typeof LOGOS;
  /** Set the height (e.g. h-7) or the width; the other follows the logo's ratio. */
  className?: string;
  /** Empty when a parent link or label already names it. */
  alt?: string;
  priority?: boolean;
};

export function Logo({ variant = "main", className = "", alt = "Bitrock", priority = false }: LogoProps) {
  const { src, crop } = LOGOS[variant];
  return (
    <span
      className={`relative inline-block overflow-hidden align-middle ${className}`}
      style={{ aspectRatio: `${crop.w} / ${crop.h}` }}
    >
      <Image
        src={src}
        alt={alt}
        width={SOURCE_SIZE}
        height={SOURCE_SIZE}
        priority={priority}
        className="absolute h-auto max-w-none"
        style={{
          width: `${(SOURCE_SIZE / crop.w) * 100}%`,
          left: `${(-crop.x / crop.w) * 100}%`,
          top: `${(-crop.y / crop.h) * 100}%`,
        }}
      />
    </span>
  );
}

// Double chevron traced from the hero illustration.
function ChevronMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 752 780" className={className} aria-hidden="true">
      <path d="M375 0 752 367v65H598L375 212 152 432H40L0 372Z" fill="currentColor" />
      <path d="M375 347 752 714v65H598L375 559 152 779H40L0 719Z" fill="currentColor" opacity=".7" />
    </svg>
  );
}

/**
 * Type-set wordmark for the large decorative footer logo. It scales with
 * font-size (e.g. text-[15cqw]) and takes its colour from currentColor.
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-[0.35em] font-display font-extrabold uppercase leading-none tracking-[0.02em] wdth-112 ${className}`}
      aria-hidden="true"
    >
      <ChevronMark className="h-[0.95em] w-auto text-orange" />
      <span>Bitrock</span>
    </span>
  );
}
