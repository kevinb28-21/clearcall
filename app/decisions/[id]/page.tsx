import { notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isReviewDue } from "@/lib/decisions";
import { DecisionDetail } from "@/components/decisions/decision-detail";
import { OutcomeForm } from "@/components/decisions/outcome-form";
import { archiveDecisionAction } from "@/lib/actions";
import { Button } from "@/components/ui/button";

export default async function DecisionPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ reviewed?: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) return null;

  const { id } = await params;
  const query = await searchParams;

  const decision = await prisma.decision.findFirst({
    where: { id, userId: session.user.id },
    include: { options: { orderBy: { sortOrder: "asc" } } },
  });

  if (!decision) notFound();

  const showOutcomeForm = isReviewDue(decision) && !decision.outcomeRecordedAt;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      {query.reviewed && (
        <p className="mb-6 rounded-lg bg-emerald-50 p-4 text-sm text-emerald-800">Outcome saved. Decision closed.</p>
      )}
      <DecisionDetail decision={decision} />
      {showOutcomeForm && (
        <div className="mt-8">
          <OutcomeForm decisionId={decision.id} />
        </div>
      )}
      {decision.status !== "ARCHIVED" && (
        <form action={archiveDecisionAction.bind(null, decision.id)} className="mt-8">
          <Button type="submit" variant="outline">
            Archive decision
          </Button>
        </form>
      )}
    </div>
  );
}
