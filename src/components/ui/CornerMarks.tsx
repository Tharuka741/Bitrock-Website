import type { CSSProperties } from "react";

type CornerMarksProps = {
  size?: number;
  inset?: string;
  color?: string;
};

/** Four L-shaped crop marks framing a box. */
export function CornerMarks({ size = 22, inset = "0", color = "var(--color-stone)" }: CornerMarksProps) {
  const line = `2px solid ${color}`;
  const base: CSSProperties = { position: "absolute", width: size, height: size };
  const corners: CSSProperties[] = [
    { left: inset, top: inset, borderLeft: line, borderTop: line },
    { right: inset, top: inset, borderRight: line, borderTop: line },
    { left: inset, bottom: inset, borderLeft: line, borderBottom: line },
    { right: inset, bottom: inset, borderRight: line, borderBottom: line },
  ];
  return (
    <>
      {corners.map((c, i) => (
        <span key={i} aria-hidden="true" style={{ ...base, ...c }} />
      ))}
    </>
  );
}
