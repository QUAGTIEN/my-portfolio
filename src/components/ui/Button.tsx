import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "dark" | "light" | "muted" | "highlight";

const VARIANTS: Record<Variant, string> = {
  dark: "bg-ink text-white hover:bg-ink/85",
  light: "bg-surface text-ink hover:bg-surface/70",
  muted: "bg-tint text-ink hover:bg-line",
  highlight: "bg-highlight text-on-highlight hover:bg-highlight/90",
};

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant };

/** Link có dạng nút. Link ngoài (http, mailto) tự mở bằng thẻ <a>. */
export function ButtonLink({ variant = "dark", className, href, ...props }: ButtonLinkProps) {
  const classes = cn(
    "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-[15px] font-semibold transition",
    "motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight",
    VARIANTS[variant],
    className,
  );
  const url = typeof href === "string" ? href : "";
  if (/^(https?:|mailto:)/.test(url)) {
    const external = url.startsWith("http");
    return (
      <a
        href={url}
        className={classes}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {props.children}
      </a>
    );
  }
  return <Link href={href} className={classes} {...props} />;
}
