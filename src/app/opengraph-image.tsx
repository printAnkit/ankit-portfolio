import { ImageResponse } from "next/og";

export const alt = "Ankit Gaur, Software Engineer. I build software end to end, from the database to the screen.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Newsreader from Google Fonts, so the card matches the site's headings.
async function serif(text: string) {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@72,500&text=${encodeURIComponent(text)}`,
  ).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\) format/)?.[1];
  return url ? fetch(url).then((r) => r.arrayBuffer()) : null;
}

export default async function Image() {
  const heading = "I build software end to end, from the database to the screen.";
  const font = await serif(`Ankit Gaur.${heading}`).catch(() => null);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f5f2ea",
          color: "#17160f",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ display: "flex", fontFamily: "Newsreader", fontSize: 40 }}>
            Ankit Gaur<span style={{ color: "#1f4d36" }}>.</span>
          </div>
          <div style={{ width: 2, height: 34, background: "#d9d2c2" }} />
          <div style={{ fontSize: 22, letterSpacing: 5, color: "#6b675c" }}>SOFTWARE ENGINEER</div>
        </div>

        <div style={{ display: "flex", fontFamily: "Newsreader", fontSize: 78, lineHeight: 1.08, letterSpacing: -1.5 }}>
          {heading}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 24 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              color: "#1f4d36",
              border: "2px solid rgba(31,77,54,0.3)",
              background: "rgba(31,77,54,0.07)",
              borderRadius: 999,
              padding: "10px 24px",
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 999, background: "#1f4d36" }} />
            Open to collaborations, freelance and full-time roles
          </div>
          <div style={{ color: "#6b675c" }}>Ghaziabad, India</div>
        </div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Newsreader", data: font, style: "normal", weight: 500 }] : [] },
  );
}
