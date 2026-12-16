import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "dark" | "light" | "muted" | "highlight";

const VARIANTS: Record<Variant, string> = {
  dark: "liquid liquid-press",
  light: "bg-surface text-ink ring-1 ring-line transition-colors hover:bg-tint",
  muted: "bg-tint text-ink transition-colors hover:bg-line",
  highlight: "liquid liquid-orange liquid-press",
};

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant };

/** Link có dạng nút. Link ngoài (http, mailto) tự mở bằng thẻ <a>. */
export function ButtonLink({ variant = "dark", className, href, ...props }: ButtonLinkProps) {
  const classes = cn(
    "inline-flex items-center gap-2 rounded-full px-5 py-3 text-[15px] font-semibold",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight",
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
