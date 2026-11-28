import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Icon khi lưu website ra màn hình chính iPhone/iPad (monogram QT giống src/app/icon.svg).
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a0a0a" }}>
        <svg width="180" height="180" viewBox="0 0 64 64" fill="none">
          <circle cx="23.5" cy="31.5" r="11.5" stroke="#ffffff" strokeWidth="5.2" />
          <path d="M27.5 36.5L35 44" stroke="#ff5f00" strokeWidth="5.2" strokeLinecap="round" />
          <path d="M36 20H52.5M44.25 20V44" stroke="#ffffff" strokeWidth="5.2" strokeLinecap="round" />
          <circle cx="51.5" cy="42.5" r="2.8" fill="#ff5f00" />
        </svg>
      </div>
    ),
    size,
  );
}
