import { ImageResponse } from "next/og";

export const alt = "Tamston: custom software, web and mobile apps, and AI automation for growing companies";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#ffffff", color: "#121316" }}>
        <div style={{ fontSize: 36, letterSpacing: -1 }}>Tamston</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, lineHeight: 1.02, letterSpacing: -5 }}>
          <span>We build the road</span>
          <span>your business runs on.</span>
        </div>
        <div style={{ fontSize: 30, color: "#55575e" }}>Custom platforms, apps and AI automation. Owned entirely by you.</div>
      </div>
    ),
    size,
  );
}
