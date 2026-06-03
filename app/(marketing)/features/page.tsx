import Link from "next/link";
import { frameworks, marketingPages } from "@/lib/copy";
import { MarketingPage, MarketingSection } from "@/components/marketing/marketing-page";
import { Button } from "@/components/ui/button";

export default function FeaturesPage() {
  const { eyebrow, title, subtitle } = marketingPages.features;

  return (
    <MarketingPage eyebrow={eyebrow} title={title} subtitle={subtitle}>
      <div className="grid gap-6 md:grid-cols-2">
        {frameworks.map((fw) => (
          <article key={fw.id} className="glass-panel rounded-2xl p-6">
            <p className="font-mono-data text-xs uppercase tracking-widest text-amber-200/80">{fw.id}</p>
            <h2 className="font-display mt-2 text-xl font-semibold text-white">{fw.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-400">{fw.summary}</p>
          </article>
        ))}
      </div>
      <MarketingSection title="Beyond the framework picker">
        <p>
          Scheduled outcome reviews turn every call into a learning loop. Search your archive, filter archived
          decisions, and inspect regret rate on the Insights dashboard.
        </p>
        <p>
          Reversibility calls capture door type, cost to undo, and early warning signals — the fields Amazon-style
          operators expect but rarely document.
        </p>
      </MarketingSection>
      <div className="flex flex-wrap gap-3">
        <Link href="/signup">
          <Button size="lg">Start logging calls</Button>
        </Link>
        <Link href="/pricing">
          <Button variant="secondary" size="lg">
            View pricing
          </Button>
        </Link>
      </div>
    </MarketingPage>
  );
}
