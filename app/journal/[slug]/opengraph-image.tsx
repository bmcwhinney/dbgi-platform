import path from "node:path";
import sharp from "sharp";
import { ImageResponse } from "next/og";
import { getAllArticles, getArticle } from "@/lib/articles";
import { articleEyebrow, typeset } from "@/types/content";
import { LOGO } from "@/lib/logo";
import { loadFont } from "@/lib/og-font";
import { logoDataUri } from "@/lib/og-logo";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "DBGI";
export const dynamicParams = false;

const LOGO_WIDTH = 150;
const LOGO_HEIGHT = Math.round((LOGO_WIDTH * LOGO.height) / LOGO.width);

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

async function heroData(src: string): Promise<string> {
  const buffer = await sharp(path.join(process.cwd(), "public", src))
    .resize(500, 630, { fit: "cover" })
    .flatten({ background: "#FCFBFA" })
    .jpeg({ quality: 86 })
    .toBuffer();
  return `data:image/jpeg;base64,${buffer.toString("base64")}`;
}

/** The card a story shows when it is shared: headline on paper, artwork or figure beside it. */
export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return new Response("Not found", { status: 404 });

  const hero = article.heroImage && !article.placeholder ? await heroData(article.heroImage) : null;
  const figure = article.placeholder ? undefined : article.figures?.[0];
  const font = await loadFont("Newsreader", 700);
  const long = article.title.length > 80;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FCFBFA" }}>
        <div
          style={{
            width: 700,
            height: 630,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "52px 56px",
            fontFamily: font ? "Newsreader" : "serif",
            color: "#06120B",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoDataUri("#009A44")} alt="" width={LOGO_WIDTH} height={LOGO_HEIGHT} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ width: 72, height: 6, background: "#F24C27", marginBottom: 22 }} />
            <div style={{ display: "flex", fontSize: 25, color: "#C23A18", marginBottom: 14 }}>
              {articleEyebrow(article)}
            </div>
            <div style={{ display: "flex", fontSize: long ? 46 : 54, lineHeight: 1.12 }}>
              {typeset(article.title)}
            </div>
          </div>
        </div>
        {hero ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={hero} alt="" width={500} height={630} />
        ) : (
          <div
            style={{
              width: 500,
              height: 630,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "0 48px",
              background: "#0D2617",
              color: "#FCFBFA",
              fontFamily: font ? "Newsreader" : "serif",
            }}
          >
            <div style={{ display: "flex", fontSize: 104, lineHeight: 1 }}>{figure?.value ?? "DBGI"}</div>
            <div style={{ display: "flex", fontSize: 32, lineHeight: 1.25, marginTop: 22, color: "#9BBA87" }}>
              {figure ? typeset(figure.label) : "Dominica Business Growth & Innovation"}
            </div>
          </div>
        )}
      </div>
    ),
    {
      ...size,
      ...(font && { fonts: [{ name: "Newsreader", data: font, weight: 700 as const }] }),
    },
  );
}
