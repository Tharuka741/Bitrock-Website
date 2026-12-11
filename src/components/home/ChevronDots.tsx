import { chevronDots } from "@/lib/chevron";

// Data points that gather into the Bitrock double chevron, then drift and twinkle.
export function ChevronDots() {
  return (
    <div className="absolute inset-0 animate-hover-float" aria-hidden="true">
      {chevronDots.map((d, i) => (
        <span key={i} style={d.style} />
      ))}
    </div>
  );
}
