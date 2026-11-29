import type { Figure } from "@/types/content";

export function FigureStrip({ figures }: { figures: Figure[] }) {
  return (
    <dl className={`figure-strip figure-strip-${Math.min(figures.length, 4)}`}>
      {figures.slice(0, 4).map((figure) => (
        <div key={figure.label}>
          <dd className="figure-value serif-text">{figure.value}</dd>
          <dt className="figure-label">{figure.label}</dt>
        </div>
      ))}
    </dl>
  );
}
