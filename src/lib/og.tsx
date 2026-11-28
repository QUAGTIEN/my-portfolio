import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Màu phải ghi trực tiếp: ImageResponse (Satori) không đọc được CSS variable của Tailwind.
// Giữ đồng bộ với token trong src/app/globals.css.
export const OG = {
  bg: "#f7f8fa",
  surface: "#ffffff",
  ink: "#0a0a0a",
  muted: "#525866",
  line: "#e4e7ec",
  orange: "#ff5f00",
} as const;

export const OG_SIZE = { width: 1200, height: 630 };

/** Be Vietnam Pro (có dấu tiếng Việt) cho ImageResponse. */
export async function ogFonts() {
  const dir = join(process.cwd(), "src/assets/fonts");
  const [medium, semibold] = await Promise.all([
    readFile(join(dir, "BeVietnamPro-Medium.ttf")),
    readFile(join(dir, "BeVietnamPro-SemiBold.ttf")),
  ]);
  return [
    { name: "Be Vietnam Pro", data: medium, weight: 500 as const, style: "normal" as const },
    { name: "Be Vietnam Pro", data: semibold, weight: 600 as const, style: "normal" as const },
  ];
}

/** Logo monogram QT (giống src/app/icon.svg và Header.tsx). */
export function OgLogo({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <rect width="64" height="64" rx="16" fill={OG.ink} />
      <circle cx="23.5" cy="31.5" r="11.5" stroke="#ffffff" strokeWidth="5.2" />
      <path d="M27.5 36.5L35 44" stroke={OG.orange} strokeWidth="5.2" strokeLinecap="round" />
      <path d="M36 20H52.5M44.25 20V44" stroke="#ffffff" strokeWidth="5.2" strokeLinecap="round" />
      <circle cx="51.5" cy="42.5" r="2.8" fill={OG.orange} />
    </svg>
  );
}

/**
 * Tiêu đề có cú pháp `*chữ*` (cam) và `==chữ==` (khối cam chữ trắng), tách theo từng từ
 * vì Satori cần mỗi phần tử là một khối flex.
 */
export function OgHeadline({ text, fontSize }: { text: string; fontSize: number }) {
  const parts = text.split(/(\*[^*]+\*|==[^=]+==)/g).filter(Boolean);
  const words: { w: string; kind: "plain" | "accent" | "mark" }[] = [];
  for (const part of parts) {
    const kind = part.startsWith("==") ? "mark" : part.startsWith("*") ? "accent" : "plain";
    const raw = kind === "mark" ? part.slice(2, -2) : kind === "accent" ? part.slice(1, -1) : part;
    if (kind === "mark") {
      words.push({ w: raw.trim(), kind });
    } else {
      raw.split(/\s+/).filter(Boolean).forEach((w) => words.push({ w, kind }));
    }
  }
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        fontSize,
        fontWeight: 600,
        lineHeight: 1.08,
        letterSpacing: "-0.035em",
        color: OG.ink,
      }}
    >
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            marginRight: "0.24em",
            marginBottom: "0.06em",
            ...(word.kind === "accent" ? { color: OG.orange } : {}),
            ...(word.kind === "mark"
              ? {
                  background: OG.orange,
                  color: "#ffffff",
                  padding: "0 0.14em",
                  borderRadius: "0.12em",
                  transform: "rotate(-1.5deg)",
                }
              : {}),
          }}
        >
          {word.w}
        </span>
      ))}
    </div>
  );
}
