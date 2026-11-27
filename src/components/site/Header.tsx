import { ButtonLink } from "@/components/ui/Button";
import { getProfile } from "@/lib/data/profile";
import { Logo } from "./Logo";
import { NavPills } from "./NavPills";

export async function Header() {
  const profile = await getProfile();
  return (
    <header className="sticky top-0 z-40 bg-bg/85 backdrop-blur-md">
      <div className="relative mx-auto flex max-w-[1240px] items-center gap-4 px-5 py-4 md:px-12">
        <Logo name={profile.full_name} />
        <NavPills />
        <ButtonLink href="/#contact" className="hidden px-5 py-2.5 sm:inline-flex">
          Liên hệ
        </ButtonLink>
      </div>
    </header>
  );
}
