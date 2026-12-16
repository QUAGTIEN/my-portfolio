import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-24">
      <p className="mb-3 font-mono text-sm text-accent">404</p>
      <h1 className="font-display text-5xl font-semibold tracking-tight md:text-7xl">
        Không tìm thấy trang
      </h1>
      <p className="mt-5 text-lg text-muted">Đường dẫn này không tồn tại hoặc đã được đổi.</p>
      <Link
        href="/"
        className="mt-8 self-start liquid liquid-orange liquid-press rounded-full px-6 py-3.5 text-sm font-semibold"
      >
        Về trang chủ
      </Link>
    </section>
  );
}
