import Link from "next/link";
import { auth } from "@/lib/auth";
import { faqItems, frameworks, marketingPages } from "@/lib/copy";
import { MarketingPage, MarketingSection } from "@/components/marketing/marketing-page";
import { Button } from "@/components/ui/button";

export default async function HelpPage() {
  const session = await auth();
  const { eyebrow, title, subtitle } = marketingPages.help;

  return (
    <MarketingPage eyebrow={eyebrow} title={title} subtitle={subtitle}>
      <MarketingSection title="Frameworks at a glance">
        <ul className="space-y-3">
          {frameworks.map((fw) => (
            <li key={fw.id}>
              <strong className="text-stone-200">{fw.name}</strong> — {fw.summary}
            </li>
          ))}
        </ul>
      </MarketingSection>
      <MarketingSection title="FAQ">
        <dl className="space-y-4">
          {faqItems.map((item) => (
            <div key={item.q}>
              <dt className="font-medium text-stone-200">{item.q}</dt>
              <dd className="mt-1">{item.a}</dd>
            </div>
          ))}
        </dl>
      </MarketingSection>
      {session ? (
        <Link href="/decisions/new">
          <Button>Log a decision</Button>
        </Link>
      ) : (
        <Link href="/signup">
          <Button>Create account</Button>
        </Link>
      )}
    </MarketingPage>
  );
}
