import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { completeOnboardingAction } from "@/lib/actions";
import { OnboardingForm } from "@/components/onboarding/onboarding-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function OnboardingPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { name: true, jobTitle: true, defaultReviewDays: true },
  });

  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <p className="font-mono-data text-xs uppercase tracking-[0.2em] text-stone-500">Welcome</p>
      <h1 className="font-display mt-2 text-3xl font-bold text-white">Calibrate your command layer</h1>
      <p className="mt-3 text-stone-400">
        Three fields so every new decision inherits your review cadence and role context.
      </p>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Operator profile</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4 text-xs text-stone-500">
            Signed in as {user?.name ?? session.user.email}. You can change these anytime in Settings.
          </p>
          <OnboardingForm
            defaultJobTitle={user?.jobTitle ?? ""}
            defaultReviewDays={user?.defaultReviewDays ?? 14}
            submitAction={completeOnboardingAction}
          />
        </CardContent>
      </Card>
    </div>
  );
}
