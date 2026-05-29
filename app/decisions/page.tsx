import Link from "next/link";
import { format } from "date-fns";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deriveStatus, statusLabel } from "@/lib/decisions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DecisionsPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const decisions = await prisma.decision.findMany({
    where: { userId: session.user.id, status: { not: "ARCHIVED" } },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Decisions</h1>
          <p className="mt-2 text-slate-600">Your searchable decision memory.</p>
        </div>
        <Link href="/decisions/new">
          <Button>New decision</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All decisions ({decisions.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {decisions.length === 0 ? (
            <p className="py-8 text-center text-slate-600">No decisions logged yet.</p>
          ) : (
            <ul className="divide-y divide-slate-200">
              {decisions.map((decision) => {
                const status = deriveStatus(decision);
                return (
                  <li key={decision.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                    <div>
                      <Link href={`/decisions/${decision.id}`} className="text-lg font-medium text-slate-900 hover:underline">
                        {decision.title}
                      </Link>
                      <p className="text-sm text-slate-500">
                        {decision.framework} · {format(decision.createdAt, "MMM d, yyyy")}
                        {decision.tags && ` · ${decision.tags}`}
                      </p>
                    </div>
                    <Badge status={status}>{statusLabel(status)}</Badge>
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
