import { marketingPages } from "@/lib/copy";
import { MarketingPage, MarketingSection } from "@/components/marketing/marketing-page";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const { eyebrow, title, subtitle } = marketingPages.contact;

  return (
    <MarketingPage eyebrow={eyebrow} title={title} subtitle={subtitle}>
      <MarketingSection title="Reach the team">
        <p>
          Email{" "}
          <a href="mailto:hello@clearcall.app" className="text-amber-200/90 hover:text-amber-100">
            hello@clearcall.app
          </a>{" "}
          for pilots, security questionnaires, or roadmap input. This demo form does not send mail yet — it previews the
          production UX.
        </p>
      </MarketingSection>
      <form className="glass-panel max-w-lg space-y-4 rounded-2xl p-6" action="#" method="post">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Work email</Label>
          <Input id="email" name="email" type="email" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" name="message" required placeholder="What are you trying to improve in your decision process?" />
        </div>
        <Button type="submit" disabled title="Outbound email not configured in demo">
          Send message (demo)
        </Button>
      </form>
    </MarketingPage>
  );
}
