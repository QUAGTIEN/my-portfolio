/**
 * URL gốc của website, dùng cho metadata, sitemap, robots, ảnh chia sẻ.
 * Thứ tự ưu tiên: NEXT_PUBLIC_SITE_URL → domain production Vercel tự cấp → localhost.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const SITE_NAME = "Quang Tiến";
export const SITE_DESCRIPTION =
  "Portfolio AI / Embedded Engineer: Edge AI trên ESP32, computer vision, hệ thống nhúng và web app.";
