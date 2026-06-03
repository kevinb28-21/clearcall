import { notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateDecisionAction } from "@/lib/actions";
import { DecisionForm } from "@/components/decisions/decision-form";
import Link from "next/link";

export default async function EditDecisionPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) return null;

  const { id } = await params;
  const decision = await prisma.decision.findFirst({
    where: { id, userId: session.user.id },
    include: { options: { orderBy: { sortOrder: "asc" } } },
  });

  if (!decision) notFound();
  if (decision.outcomeRecordedAt) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link href={`/decisions/${id}`} className="text-sm text-amber-200/90 hover:text-amber-100">
        ← Back to decision
      </Link>
      <h1 className="font-display mt-4 text-3xl font-bold text-white">Edit decision</h1>
      <p className="mt-2 text-stone-400">Update context before an outcome is recorded.</p>
      <div className="mt-8">
        <DecisionForm
          mode="edit"
          decisionId={id}
          initial={decision}
          submitAction={updateDecisionAction.bind(null, id)}
        />
      </div>
    </div>
  );
}
