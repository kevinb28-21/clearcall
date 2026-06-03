import { AppHeader } from "@/components/layout/app-header";
import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { NeuralChrome } from "@/components/layout/neural-chrome";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <NeuralChrome>
      <AppHeader variant="marketing" />
      <main>{children}</main>
      <MarketingFooter />
    </NeuralChrome>
  );
}
