import type { ReactNode } from "react";

export default function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <header className="reveal max-w-2xl">
        <p className="text-accent font-mono text-xs font-medium tracking-[0.18em] uppercase">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {description && <p className="text-muted mt-4 text-base leading-relaxed sm:text-lg">{description}</p>}
      </header>
      <div className="reveal mt-12">{children}</div>
    </section>
  );
}
