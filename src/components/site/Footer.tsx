import { getProfile } from "@/lib/data/profile";

export async function Footer() {
  const profile = await getProfile();
  return (
    <footer className="mx-auto flex w-full max-w-[1240px] flex-wrap justify-between gap-2 px-5 pt-8 pb-12 text-sm text-muted md:px-12">
      <span>
        © 2026 {profile.full_name} · {profile.role}
      </span>
      <span>Next.js · Supabase · Vercel</span>
    </footer>
  );
}
