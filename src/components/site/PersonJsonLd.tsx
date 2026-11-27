import { SITE_URL } from "@/lib/site";
import type { Profile, SocialLink } from "@/lib/types";

/** Dữ liệu có cấu trúc schema.org/Person để Google hiểu trang hồ sơ cá nhân. */
export function PersonJsonLd({ profile, links }: { profile: Profile; links: SocialLink[] }) {
  const school = profile.facts.find((f) => f.label === "Trường")?.value;
  const email = links.find((l) => l.platform === "email")?.url.replace(/^mailto:/, "");
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.full_name,
    jobTitle: profile.role,
    description: profile.intro,
    url: SITE_URL,
    ...(profile.avatar_url
      ? { image: profile.avatar_url.startsWith("/") ? `${SITE_URL}${profile.avatar_url}` : profile.avatar_url }
      : {}),
    ...(email ? { email } : {}),
    ...(profile.location ? { address: { "@type": "PostalAddress", addressLocality: profile.location, addressCountry: "VN" } } : {}),
    ...(school ? { alumniOf: { "@type": "CollegeOrUniversity", name: school } } : {}),
    sameAs: links.filter((l) => l.url.startsWith("http")).map((l) => l.url),
  };
  return (
    <script
      type="application/ld+json"
      // Escape "<" để nội dung không thể đóng thẻ script.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
