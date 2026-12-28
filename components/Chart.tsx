import Link from "next/link";
import { chartRows, getChart, type BarChart, type ShareChart } from "@/lib/charts";

function Bars({ chart }: { chart: BarChart }) {
  return (
    <div className="chart-bars">
      {chart.rows.map((row) => {
        const bar = (
          <div
            className={`chart-bar tone-${row.tone ?? "main"}`}
            style={{ width: `${(row.value / chart.max) * 100}%` }}
          />
        );
        return (
          <div key={row.label} className="chart-row">
            <div className="chart-row-label">{row.label}</div>
            <div className="chart-track">
              {chart.meter ? <div className="chart-meter">{bar}</div> : bar}
              <span className="chart-value">{row.display}</span>
            </div>
          </div>
        );
      })}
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
      <div className="chart-legend">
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
export function Chart({ id, link = false }: { id: string; link?: boolean }) {
  const chart = getChart(id);
  if (!chart) return null;

  return (
    <figure className="chart">
      <figcaption>
        <div className="chart-title">
          {link && chart.story ? <Link href={`/journal/${chart.story}`}>{chart.title}</Link> : chart.title}
        </div>
        <div className="chart-subtitle">{chart.subtitle}</div>
      </figcaption>
      <div aria-hidden="true">
        {chart.kind === "bars" ? <Bars chart={chart} /> : <Share chart={chart} />}
      </div>
      <div className="visually-hidden">
        <table>
          <caption>{chart.subtitle}</caption>
          <tbody>
            {chartRows(chart).map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="chart-foot">
        <span>Source: {chart.source}</span>
        <a href={`/data/${id}.csv`} download>
          Download the data
        </a>
      </div>
    </figure>
  );
}
