import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Ayan Labs — Ayan Atif, Creative Developer & Graphic Designer";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(155deg, #0d0d0d, #050505 60%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background:
              "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(212,175,55,0.18), transparent 70%)",
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 132,
            fontWeight: 700,
            letterSpacing: 6,
            color: "#ffffff",
            fontFamily: "sans-serif",
          }}
        >
          AYAN LABS
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 30,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#d4af37",
            fontFamily: "sans-serif",
          }}
        >
          Creative Developer · Graphic Designer · Brand Builder
        </div>
      </div>
    ),
    { ...size }
  );
}
