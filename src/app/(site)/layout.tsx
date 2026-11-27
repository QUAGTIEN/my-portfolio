import { CursorProbe } from "@/components/site/CursorProbe";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <span id="top" aria-hidden className="absolute top-0" />
      <Header />
      <main className="mx-auto w-full max-w-[1240px] flex-1 px-5 md:px-12">{children}</main>
      <Footer />
      <CursorProbe />
    </>
  );
}
