import { ImageResponse } from "next/og";
import { getProfile } from "@/lib/data/profile";
import { OG, OG_SIZE, OgHeadline, OgLogo, ogFonts } from "@/lib/og";

export const alt = "Quang Tiến · AI / Embedded Engineer";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const [profile, fonts] = await Promise.all([getProfile(), ogFonts()]);
  const stats = profile.hero_stats.slice(0, 4);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: OG.bg,
          padding: "56px 72px",
          fontFamily: "Be Vietnam Pro",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 600, color: OG.ink }}>
            <OgLogo />
            {profile.full_name}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: OG.orange,
              color: "#ffffff",
              fontSize: 22,
              fontWeight: 500,
              padding: "10px 20px",
              borderRadius: 12,
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 10, background: "#ffffff" }} />
            {profile.role}
          </div>
        </div>

        <OgHeadline text={profile.headline} fontSize={82} />

        <div style={{ display: "flex", borderTop: `2px solid ${OG.line}`, paddingTop: 26 }}>
          {stats.map((s) => (
            <div key={s.label} style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <div style={{ fontSize: 48, fontWeight: 600, color: OG.ink, letterSpacing: "-0.03em" }}>{s.value}</div>
              <div style={{ fontSize: 20, fontWeight: 500, color: OG.muted }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
