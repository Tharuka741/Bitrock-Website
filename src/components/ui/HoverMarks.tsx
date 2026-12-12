// Hover decorations for linked cards (case studies, articles). The card link
// needs `photo-group group relative`; see `.hover-corner` in globals.css.

/** Orange arrow badge that appears on the photo when the card is hovered. */
export function HoverArrow() {
  return (
    <span
      className="absolute top-5 right-5 flex size-11 translate-y-1 items-center justify-center bg-orange text-lg text-ink opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      aria-hidden="true"
    >
      ↗
    </span>
  );
}

/** Four corner marks that close in around the whole card on hover. */
export function HoverFrame() {
  return (
    <>
      {(["tl", "tr", "bl", "br"] as const).map((c) => (
        <span key={c} data-c={c} className="hover-corner" aria-hidden="true" />
      ))}
    </>
  );
}
