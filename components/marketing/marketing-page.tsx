import type { ReactNode } from "react";

export function MarketingPage({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="relative z-10 mx-auto max-w-4xl px-4 py-16 md:py-20">
      <p className="font-mono-data text-xs uppercase tracking-[0.2em] text-stone-500">{eyebrow}</p>
      <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-400">{subtitle}</p>
      <div className="mt-12 space-y-8">{children}</div>
    </div>
  );
}

export function MarketingSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="glass-panel rounded-2xl p-6 md:p-8">
      <h2 className="font-display text-xl font-semibold text-white">{title}</h2>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-stone-400">{children}</div>
    </section>
  );
}
