import { CHARTS, chartRows, getChart } from "@/lib/charts";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(CHARTS).map((id) => ({ file: `${id}.csv` }));
}

const quote = (value: string | number) => `"${String(value).replace(/"/g, '""')}"`;

/** Each house chart as a CSV file, with its title and source. */
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const chart = getChart(file.replace(/\.csv$/, ""));
  if (!chart) return new Response("Not found", { status: 404 });

  const lines = [
    [quote("Label"), quote(chart.unit)].join(","),
    ...chartRows(chart).map((row) => [quote(row.label), row.value].join(",")),
    "",
    [quote("Chart"), quote(`${chart.title}. ${chart.subtitle}`)].join(","),
    [quote("Source"), quote(chart.source)].join(","),
  ];

  return new Response(lines.join("\r\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8" },
  });
}
