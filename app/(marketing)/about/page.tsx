import Link from "next/link";
import { marketingPages } from "@/lib/copy";
import { MarketingPage, MarketingSection } from "@/components/marketing/marketing-page";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  const { eyebrow, title, subtitle } = marketingPages.about;

  return (
    <MarketingPage eyebrow={eyebrow} title={title} subtitle={subtitle}>
      <MarketingSection title="The problem we kept seeing">
        <p>
          Founders and operators make dozens of irreversible calls per quarter. Most live in Slack threads, Notion
          pages, or memory. When outcomes arrive six months later, nobody can answer what was decided, why, or what
          they would do differently.
        </p>
      </MarketingSection>
      <MarketingSection title="What ClearCall optimizes for">
        <p>
          Speed under pressure without sacrificing revisitability. A decision should take minutes to log and seconds to
          find again. Reviews should feel like a calendar habit, not a post-mortem guilt trip.
        </p>
      </MarketingSection>
      <MarketingSection title="Who it is for">
        <p>
          CEOs, heads of product, engineering leaders, and chiefs of staff who already think in bets — they just lack a
          system that remembers the bets.
        </p>
      </MarketingSection>
      <Link href="/contact">
        <Button variant="secondary">Contact us</Button>
      </Link>
    </MarketingPage>
  );
}
