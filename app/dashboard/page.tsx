import Link from "next/link";
import { format } from "date-fns";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { track } from "@/lib/analytics";
import { deriveStatus, isReviewDue, statusLabel } from "@/lib/decisions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  track("dashboard_viewed");

  const decisions = await prisma.decision.findMany({
    where: { userId: session.user.id, status: { not: "ARCHIVED" } },
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  const reviewDue = decisions.filter((d) => isReviewDue(d));
  const activeCount = decisions.filter((d) => d.status === "ACTIVE" || deriveStatus(d) === "ACTIVE").length;
  const completedCount = decisions.filter((d) => d.outcomeRecordedAt).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="mt-2 text-slate-600">Welcome back{session.user.name ? `, ${session.user.name}` : ""}.</p>
        </div>
        <Link href="/decisions/new">
          <Button>New decision</Button>
        </Link>
      </div>

      <div className="mb-8 grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Active decisions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-slate-900">{activeCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Reviews due</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-amber-700">{reviewDue.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Outcomes recorded</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-emerald-700">{completedCount}</p>
          </CardContent>
        </Card>
      </div>

      {reviewDue.length > 0 && (
        <Card className="mb-8 border-amber-200 bg-amber-50">
          <CardHeader>
            <CardTitle>Needs your review</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {reviewDue.map((decision) => (
              <div key={decision.id} className="flex items-center justify-between gap-4 rounded-lg bg-white p-4">
                <div>
                  <p className="font-medium text-slate-900">{decision.title}</p>
                  <p className="text-sm text-slate-500">Due {format(decision.reviewAt!, "MMM d, yyyy")}</p>
                </div>
                <Link href={`/decisions/${decision.id}`}>
                  <Button size="sm">Review</Button>
                </Link>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Recent decisions</CardTitle>
        </CardHeader>
        <CardContent>
          {decisions.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-slate-600">No decisions yet.</p>
              <Link href="/decisions/new" className="mt-4 inline-block">
                <Button>Log your first decision</Button>
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200">
              {decisions.slice(0, 8).map((decision) => {
                const status = deriveStatus(decision);
                return (
                  <li key={decision.id} className="flex items-center justify-between gap-4 py-4">
                    <div>
                      <Link href={`/decisions/${decision.id}`} className="font-medium text-slate-900 hover:underline">
                        {decision.title}
                      </Link>
                      <p className="text-sm text-slate-500">{format(decision.createdAt, "MMM d, yyyy")}</p>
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
