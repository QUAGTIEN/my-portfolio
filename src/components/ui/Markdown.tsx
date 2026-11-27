import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

const components: Components = {
  h2: ({ children }) => (
    <h2 className="mt-12 mb-4 font-display text-3xl font-semibold tracking-tight first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-8 mb-3 font-display text-xl font-semibold tracking-tight">{children}</h3>
  ),
  p: ({ children }) => <p className="mb-4 text-[17px] leading-relaxed text-muted">{children}</p>,
  strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
  ul: ({ children }) => <ul className="mb-5 space-y-2 text-[17px] text-muted">{children}</ul>,
  ol: ({ children }) => (
    <ol className="mb-5 list-decimal space-y-2 pl-5 text-[17px] text-muted">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="relative pl-5 before:absolute before:top-[0.7em] before:left-0 before:h-0.5 before:w-2.5 before:bg-highlight">
      {children}
    </li>
  ),
  a: ({ href, children }) => (
    <a href={href} className="font-medium text-ink underline decoration-highlight decoration-2 underline-offset-4">
      {children}
    </a>
  ),
  code: ({ children }) => (
    <code className="rounded-md bg-bg px-1.5 py-0.5 font-mono text-[0.9em] text-ink">{children}</code>
  ),
  table: ({ children }) => (
    <div className="mb-6 overflow-x-auto rounded-2xl border border-line">
      <table className="w-full text-left text-[15px]">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b border-line bg-bg px-4 py-3 text-[13px] font-medium text-muted">{children}</th>
  ),
  td: ({ children }) => <td className="border-b border-line px-4 py-3 font-medium last:font-mono">{children}</td>,
};

export function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("[&_tr:last-child_td]:border-0", className)}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
