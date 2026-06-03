import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DecisionForm } from "@/components/decisions/decision-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function NewDecisionPage() {
  const session = await auth();
  const user = session?.user?.id
    ? await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { defaultReviewDays: true },
      })
    : null;
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-8">
        <p className="font-mono-data text-xs uppercase tracking-[0.2em] text-stone-500">New decision</p>
        <h1 className="font-display mt-2 text-3xl font-bold text-white">Log a decision</h1>
        <p className="mt-2 text-stone-400">Capture context under pressure. Review when reality answers.</p>
      </div>
      <Card className="glow-ring">
        <CardHeader>
          <CardTitle>Decision record</CardTitle>
        </CardHeader>
        <CardContent>
          <DecisionForm defaultReviewDays={user?.defaultReviewDays ?? 14} />
        </CardContent>
      </Card>
    </div>
  );
}
