import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { getTeam } from "@/lib/content";

export const alt = site.seo.ogImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

// Colors mirror the design tokens in app/globals.css (CSS variables are not available here).
const colors = {
  ink: "#0b0b0c",
  bone: "#f3f1ec",
  steel: "#8b9099",
  racing: "#fa6800",
};

export default function OpengraphImage() {
  const team = getTeam();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: `linear-gradient(135deg, #1a1c20 0%, ${colors.ink} 55%, #2b1a0c 100%)`,
          color: colors.bone,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ display: "flex" }}>
            <div style={{ width: 20, height: 6, background: "#009246" }} />
            <div style={{ width: 20, height: 6, background: "#f4f5f0" }} />
            <div style={{ width: 20, height: 6, background: "#ce2b37" }} />
          </div>
          <div style={{ fontSize: 22, letterSpacing: 6, textTransform: "uppercase", color: colors.steel }}>
            {team.descriptor}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 124, fontWeight: 800, lineHeight: 0.9, textTransform: "uppercase", letterSpacing: -2 }}>
            {team.name}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 28, marginTop: 28 }}>
            <div style={{ width: 120, height: 10, background: colors.racing }} />
            <div style={{ fontSize: 40, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2 }}>
              {`Racing since ${team.foundedYear}`}
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
