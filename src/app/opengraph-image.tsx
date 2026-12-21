import { ImageResponse } from "next/og";
import { profile } from "@/lib/cv-data";

export const alt = `${profile.name} — ${profile.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #0b1120 0%, #1e3a8a 100%)",
          color: "white",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 96,
            height: 96,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 20,
            background: "#2563eb",
            fontSize: 44,
            fontWeight: 700,
          }}
        >
          EM
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ marginTop: 16, fontSize: 34, color: "#bfdbfe" }}>{profile.tagline}</div>
          <div style={{ marginTop: 28, fontSize: 26, color: "#94a3b8" }}>
            {`${profile.researchInterests.join(" · ")} — Cebu City, Philippines`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
