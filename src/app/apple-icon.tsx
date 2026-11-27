import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Icon khi lưu website ra màn hình chính iPhone/iPad (giống src/app/icon.svg).
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a0a0a" }}>
        <svg width="180" height="180" viewBox="0 0 64 64" fill="none">
          <path d="M20 16v14a8 8 0 0 0 8 8h18M20 48V38" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="20" cy="16" r="6" fill="#0a0a0a" stroke="#ffffff" strokeWidth="4.5" />
          <circle cx="20" cy="48" r="6" fill="#0a0a0a" stroke="#ffffff" strokeWidth="4.5" />
          <circle cx="47" cy="38" r="7.5" fill="#ff5f00" />
        </svg>
      </div>
    ),
    size,
  );
}
