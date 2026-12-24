import { ImageResponse } from "next/og";

export const alt = "Tamston: custom software, web and mobile apps, and AI automation for growing companies";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "radial-gradient(70% 60% at 50% 110%, #2338c9 0%, #07080a 70%)", color: "#eeeff1" }}>
        <div style={{ fontSize: 30, letterSpacing: 6, color: "#9db0ff" }}>TAMSTON</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.02, letterSpacing: -3 }}>
          <span>We build the road</span>
          <span style={{ display: "flex" }}>your business&nbsp;<span style={{ color: "#4a68ff" }}>runs on.</span></span>
        </div>
        <div style={{ fontSize: 28, color: "#8a8f98" }}>Custom platforms, apps and AI automation. Owned entirely by you.</div>
      </div>
    ),
    size,
  );
}
