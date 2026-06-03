import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppShell, AppTopBar } from "@/components/layout/app-shell";
import { OnboardingGate } from "@/components/layout/onboarding-gate";
import { NeuralChrome } from "@/components/layout/neural-chrome";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  let onboardingDone = true;
  let plan = "free";
  let activeCount = 0;

  if (session?.user?.id) {
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { onboardingDone: true, plan: true },
    });
    onboardingDone = user?.onboardingDone ?? true;
    plan = user?.plan ?? session.user.plan ?? "free";
    activeCount = await prisma.decision.count({
      where: {
        userId: session.user.id,
        status: { notIn: ["ARCHIVED", "COMPLETED"] },
        outcomeRecordedAt: null,
      },
    });
  }

  return (
    <NeuralChrome>
      <AppTopBar />
      <OnboardingGate onboardingDone={onboardingDone}>
        <AppShell plan={plan} activeCount={activeCount}>
          <main className="pb-20 lg:pb-0">{children}</main>
        </AppShell>
      </OnboardingGate>
    </NeuralChrome>
  );
}
