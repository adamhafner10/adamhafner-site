import { ImageResponse } from "next/og";

export const alt = "Adam Hafner — Turn your content into paying clients";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#faf8f4",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 10, background: "#7A1F2B" }} />

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 52,
              height: 52,
              borderRadius: 12,
              background: "#0f0d0c",
              color: "#faf8f4",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            AH
          </div>
          <div style={{ fontSize: 26, fontWeight: 600, color: "#0f0d0c" }}>Adam Hafner</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: 4, color: "#7A1F2B", textTransform: "uppercase" }}>
            The Operator Stack
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 86, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3, color: "#0f0d0c", marginTop: 20 }}>
            Turn your content into&nbsp;<span style={{ color: "#7A1F2B" }}>paying clients.</span>
          </div>
        </div>

        <div style={{ fontSize: 26, color: "#5c554e" }}>
          An AI-powered content engine that turns posts into paying clients.
        </div>
      </div>
    ),
    { ...size },
  );
}
