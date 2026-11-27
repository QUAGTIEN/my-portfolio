import { siFacebook, siGithub } from "simple-icons";
import { Globe, Mail } from "lucide-react";
import type { SocialPlatform } from "@/lib/types";

function BrandSvg({ path, className }: { path: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d={path} />
    </svg>
  );
}

/** LinkedIn không có trong simple-icons nên vẽ chữ "in" đơn giản. */
function LinkedInGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor" />
      <path d="M7 10v7M7 7v.01M11 17v-4a2.5 2.5 0 0 1 5 0v4M11 10v7" stroke="var(--color-surface)" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function SocialIcon({ platform, className = "size-[18px]" }: { platform: SocialPlatform; className?: string }) {
  switch (platform) {
    case "github":
      return <BrandSvg path={siGithub.path} className={className} />;
    case "facebook":
      return <BrandSvg path={siFacebook.path} className={className} />;
    case "linkedin":
      return <LinkedInGlyph className={className} />;
    case "email":
      return <Mail className={className} strokeWidth={1.9} aria-hidden />;
    default:
      return <Globe className={className} strokeWidth={1.9} aria-hidden />;
  }
}
