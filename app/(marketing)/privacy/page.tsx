import { marketingPages } from "@/lib/copy";
import { MarketingPage, MarketingSection } from "@/components/marketing/marketing-page";

export default function PrivacyPage() {
  const { eyebrow, title, subtitle } = marketingPages.privacy;

  return (
    <MarketingPage eyebrow={eyebrow} title={title} subtitle={subtitle}>
      <MarketingSection title="Data we store">
        <p>
          Account email, display name, optional job title, password hash, and every decision field you enter (title,
          context, frameworks, options, outcomes, tags).
        </p>
      </MarketingSection>
      <MarketingSection title="How we use it">
        <p>
          To authenticate you, render your workspace, schedule reviews, and compute aggregate insights inside your
          account. We do not sell decision content or use it to train third-party models in this product.
        </p>
      </MarketingSection>
      <MarketingSection title="Retention & deletion">
        <p>
          You may archive decisions or delete your account by contacting support in production. Demo data lives in a
          local database on your machine.
        </p>
      </MarketingSection>
      <MarketingSection title="Cookies">
        <p>Session cookies power authentication via NextAuth. No advertising trackers are set by ClearCall.</p>
      </MarketingSection>
      <p className="text-xs text-stone-600">Last updated: May 2026 · Demo policy copy; not legal advice.</p>
    </MarketingPage>
  );
}
