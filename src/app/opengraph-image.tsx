import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const runtime = "nodejs";
export const alt = `${siteConfig.name} — AI-powered ERP, websites, hardware, and digital marketing`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #0b1114 0%, #16324f 55%, #0f6b63 140%)",
          color: "#e8eeef",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 24,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#3dcfc2",
            fontWeight: 700,
          }}
        >
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.08, maxWidth: 920 }}>
            AI-powered technology built around your business
          </div>
          <div style={{ fontSize: 26, color: "#9aabae", maxWidth: 820 }}>
            AI-powered ERP, websites, digital marketing, and hardware and network
          </div>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 20, color: "#8aa0a4" }}>
          <span>ERP · Websites · Hardware · Digital Marketing</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
