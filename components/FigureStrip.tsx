import type { CSSProperties } from "react";
import type { Figure } from "@/types/content";

export function FigureStrip({ figures }: { figures: Figure[] }) {
  const shown = figures.slice(0, 4);
  return (
    <dl className="figure-strip" style={{ "--n": shown.length } as CSSProperties}>
      {shown.map((figure) => (
        <div key={figure.label}>
          <dd className="figure-value">{figure.value}</dd>
          <dt className="figure-label">{figure.label}</dt>
        </div>
      ))}
    </dl>
  );
}
