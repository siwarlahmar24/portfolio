import { ImageResponse } from "next/og";

export const alt = "Siwar Lahmar — Développeuse Front-End Senior";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          background: "linear-gradient(135deg, #090d16 0%, #0f172a 60%, #134e4a 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "12px",
              background: "#0d9488",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            SL
          </div>
          <span
            style={{
              fontSize: "22px",
              color: "#2dd4bf",
              fontWeight: 600,
            }}
          >
            Portfolio · 6+ ans d&apos;expérience
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Siwar Lahmar
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#2dd4bf",
            }}
          >
            Développeuse Front-End Senior
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#cbd5e1",
              maxWidth: "900px",
            }}
          >
            Vue.js 2/3 · Nuxt.js · Next.js · TypeScript · CRM, E-commerce &amp; SEO Technique
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148, 163, 184, 0.25)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94a3b8",
          }}
        >
          <span>siwarlahmar22@gmail.com</span>
          <span>Remote / Hybride · Tunisie</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
