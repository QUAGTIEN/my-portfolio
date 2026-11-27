import { ImageResponse } from "next/og";
import { getProjectBySlug, getProjects } from "@/lib/data/projects";
import { PROJECT_STATUS_LABEL } from "@/lib/labels";
import { OG, OG_SIZE, OgLogo, ogFonts } from "@/lib/og";

export const alt = "Dự án của Quang Tiến";
export const size = OG_SIZE;
export const contentType = "image/png";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.length > 0 ? projects.map((p) => ({ slug: p.slug })) : [{ slug: "__placeholder__" }];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [project, fonts] = await Promise.all([getProjectBySlug(slug), ogFonts()]);

  const title = project?.title ?? "Dự án";
  const category = project?.category ?? "";
  const status = project ? PROJECT_STATUS_LABEL[project.status] : "";
  const metrics = project?.metrics.slice(0, 3) ?? [];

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
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, fontWeight: 600, color: OG.ink }}>
            <OgLogo size={40} />
            Quang Tiến · Dự án
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            {category ? (
              <div style={{ fontSize: 22, fontWeight: 500, color: OG.muted, textTransform: "uppercase" }}>{category}</div>
            ) : null}
            {status ? (
              <div
                style={{
                  display: "flex",
                  background: OG.orange,
                  color: "#ffffff",
                  fontSize: 22,
                  fontWeight: 500,
                  padding: "8px 18px",
                  borderRadius: 10,
                }}
              >
                {status}
              </div>
            ) : null}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: title.length > 24 ? 84 : 104,
            fontWeight: 600,
            lineHeight: 1.04,
            letterSpacing: "-0.035em",
            color: OG.ink,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {metrics.map((m) => (
            <div
              key={m.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                background: OG.surface,
                borderRadius: 22,
                padding: "22px 26px",
              }}
            >
              <div style={{ fontSize: 46, fontWeight: 600, color: OG.orange, letterSpacing: "-0.03em" }}>{m.value}</div>
              <div style={{ fontSize: 20, fontWeight: 500, color: OG.muted }}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
