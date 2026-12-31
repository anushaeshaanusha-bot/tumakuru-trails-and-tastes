import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <header className="border-b border-border bg-secondary/60">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="text-sm font-semibold uppercase tracking-widest text-earth">{eyebrow}</p>
        <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">{title}</h1>
        {children && <div className="mt-3 max-w-2xl text-lg text-muted-foreground">{children}</div>}
      </div>
    </header>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`mx-auto max-w-6xl px-4 py-12 sm:px-6 ${className}`}>{children}</section>;
}
