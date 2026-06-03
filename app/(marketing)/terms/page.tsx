import { marketingPages } from "@/lib/copy";
import { MarketingPage, MarketingSection } from "@/components/marketing/marketing-page";

export default function TermsPage() {
  const { eyebrow, title, subtitle } = marketingPages.terms;

  return (
    <MarketingPage eyebrow={eyebrow} title={title} subtitle={subtitle}>
      <MarketingSection title="Acceptance">
        <p>
          By using ClearCall you agree to these terms. If you are using a company account, you confirm you have authority
          to bind your organization.
        </p>
      </MarketingSection>
      <MarketingSection title="Service description">
        <p>
          ClearCall is a decision journaling tool. It does not provide legal, financial, or investment advice. Outcomes
          you record are your own judgments.
        </p>
      </MarketingSection>
      <MarketingSection title="Acceptable use">
        <p>
          Do not attempt to access other users&apos; data, probe rate limits, or upload unlawful content. We may suspend
          accounts that abuse the platform.
        </p>
      </MarketingSection>
      <MarketingSection title="Disclaimer">
        <p>
          The demo is provided as-is without uptime guarantees. Production terms would add SLA, support tiers, and
          liability caps negotiated with your counsel.
        </p>
      </MarketingSection>
      <p className="text-xs text-stone-600">Last updated: May 2026 · Demo terms copy; not legal advice.</p>
    </MarketingPage>
  );
}
