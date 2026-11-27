type PlaceholderProps = {
  route: string;
  title: string;
  phase: string;
  description?: string;
};

/** Khung tạm cho các trang chưa xây dựng. Xoá khi trang được làm thật. */
export function Placeholder({ route, title, phase, description }: PlaceholderProps) {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-24">
      <p className="mb-3 font-mono text-sm text-accent">{route}</p>
      <h1 className="font-display text-5xl font-semibold tracking-tight md:text-7xl">
        {title}
      </h1>
      {description ? <p className="mt-5 max-w-xl text-lg text-muted">{description}</p> : null}
      <span className="mt-8 inline-flex items-center gap-2 rounded-lg bg-highlight px-3 py-1.5 text-sm font-medium text-on-highlight">
        <span className="size-1.5 rounded-full bg-current" />
        {phase}
      </span>
    </section>
  );
}
