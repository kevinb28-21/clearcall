import { marketingPages } from "@/lib/copy";
import { MarketingPage, MarketingSection } from "@/components/marketing/marketing-page";

export default function SecurityPage() {
  const { eyebrow, title, subtitle } = marketingPages.security;

  return (
    <MarketingPage eyebrow={eyebrow} title={title} subtitle={subtitle}>
      <MarketingSection title="Access control">
        <p>
          Every decision query and mutation is scoped by authenticated user ID. Updates use conditional writes so a
          guessed ID cannot touch another tenant&apos;s record.
        </p>
      </MarketingSection>
      <MarketingSection title="Authentication">
        <p>
          Passwords are hashed with bcrypt (cost 12). Login and signup are rate-limited per IP. Post-login redirects
          validate paths to prevent open redirects.
        </p>
      </MarketingSection>
      <MarketingSection title="Input validation">
        <p>
          Server-side Zod schemas cap field lengths on titles, context, tags, and search queries. Decision creation and
          updates are throttled per user.
        </p>
      </MarketingSection>
      <MarketingSection title="Demo deployment note">
        <p>
          This build uses a local SQLite database for development. Production would add TLS everywhere, secrets
          management, audit logging, and optional SSO — contact us for a security packet.
        </p>
      </MarketingSection>
    </MarketingPage>
  );
}
