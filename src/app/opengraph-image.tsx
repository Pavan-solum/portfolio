import { ImageResponse } from "next/og";
import { profile } from "@/lib/data/profile";

export const runtime = "edge";
export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0f172a 0%, #312e81 100%)",
          color: "white",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 999,
              background: "#6366f1",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            {profile.name.charAt(0)}
          </div>
          <div style={{ fontSize: 28, opacity: 0.9 }}>{profile.name}</div>
        </div>

        <div>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 900 }}>
            {profile.title}
          </div>
          <div style={{ marginTop: 16, fontSize: 30, opacity: 0.9 }}>
            {profile.subtitle}
          </div>
          <div style={{ marginTop: 20, fontSize: 26, opacity: 0.8, maxWidth: 800 }}>
            {profile.tagline}
          </div>
        </div>

        <div style={{ display: "flex", gap: 24, fontSize: 22, opacity: 0.75 }}>
          <span>{profile.location}</span>
          <span>•</span>
          <span>Vue.js · React · Node.js</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
