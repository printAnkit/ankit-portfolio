import type { ReactNode } from "react";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-[6px] px-5 text-[15px] font-medium transition-all duration-200 hover:-translate-y-px active:translate-y-0 active:scale-[0.98]";

export function PrimaryButton({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} bg-ink text-paper hover:bg-green`}
    >
      {children}
    </a>
  );
}

export function SecondaryButton({
  href,
  children,
  external,
  download,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  download?: string;
}) {
  return (
    <a
      href={href}
      download={download}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} border border-ink/25 text-ink hover:border-ink hover:bg-ink/[0.03]`}
    >
      {children}
    </a>
  );
}

export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">
      <span className="text-green">{index}</span>
      <span className="h-px w-8 bg-line" aria-hidden />
      {children}
    </p>
  );
}
