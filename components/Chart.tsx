import Link from "next/link";
import { CHARTS, type BarChart, type ChartId, type ShareChart } from "@/lib/charts";

function Bars({ chart }: { chart: BarChart }) {
  return (
    <div className="chart-bars">
      {chart.rows.map((row) => (
        <div key={row.label} className="chart-row">
          <div className="chart-row-label">{row.label}</div>
          <div className="chart-track">
            {chart.meter ? (
              <div className="chart-meter">
                <div className="chart-bar is-emphasis" style={{ width: `${(row.value / chart.max) * 100}%` }} />
              </div>
            ) : (
              <div
                className={row.emphasis ? "chart-bar is-emphasis" : "chart-bar"}
                style={{ width: `${(row.value / chart.max) * 100}%` }}
              />
            )}
            <span className="chart-value">{row.display}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function Share({ chart }: { chart: ShareChart }) {
  return (
    <>
      <div className="chart-share">
        {chart.parts.map((part) => (
          <div key={part.label} className={`chart-part tone-${part.tone}`} style={{ flexGrow: part.value }}>
            {part.value}
          </div>
        ))}
      </div>
      <div className="chart-legend" aria-hidden="true">
        {chart.parts.map((part) => (
          <span key={part.label}>
            <i className={`chart-key tone-${part.tone}`} />
            {part.label}
          </span>
        ))}
      </div>
    </>
  );
}

/** `link` turns the title into a link to the story; leave it off inside that story. */
export function Chart({ id, link = false }: { id: ChartId; link?: boolean }) {
  const chart: BarChart | ShareChart | undefined = CHARTS[id];
  if (!chart) return null;

  const rows =
    chart.kind === "bars"
      ? chart.rows.map((r) => [r.label, r.display])
      : chart.parts.map((p) => [p.label, String(p.value)]);

  return (
    <figure className="chart">
      <figcaption>
        <div className="chart-title serif-text">
          {link ? <Link href={`/journal/${chart.story}`}>{chart.title}</Link> : chart.title}
        </div>
        <div className="chart-subtitle">{chart.subtitle}</div>
      </figcaption>
      <div aria-hidden="true">
        {chart.kind === "bars" ? <Bars chart={chart} /> : <Share chart={chart} />}
      </div>
      <table className="visually-hidden">
        <caption>{chart.subtitle}</caption>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="chart-source">Source: {chart.source}</div>
    </figure>
  );
}
