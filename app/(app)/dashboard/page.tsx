import Link from "next/link";
import { format } from "date-fns";
import { Activity, CheckCircle2, Clock } from "lucide-react";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { track } from "@/lib/analytics";
import { deriveStatus, statusLabel } from "@/lib/decisions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  track("dashboard_viewed");
  const userId = session.user.id;
  const now = new Date();

  const [decisions, reviewDue, activeCount, completedCount] = await Promise.all([
    prisma.decision.findMany({
      where: { userId, status: { not: "ARCHIVED" } },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
    prisma.decision.findMany({
      where: {
        userId,
        status: { not: "ARCHIVED" },
        outcomeRecordedAt: null,
        reviewAt: { lt: now },
      },
      orderBy: { reviewAt: "asc" },
    }),
    prisma.decision.count({
      where: {
        userId,
        status: { notIn: ["ARCHIVED", "COMPLETED"] },
        outcomeRecordedAt: null,
        OR: [{ reviewAt: null }, { reviewAt: { gte: now } }],
      },
    }),
    prisma.decision.count({
      where: { userId, outcomeRecordedAt: { not: null } },
    }),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono-data text-xs uppercase tracking-[0.2em] text-stone-500">Overview</p>
          <h1 className="font-display mt-2 text-3xl font-bold text-white md:text-4xl">
            Decision map
          </h1>
          <p className="mt-2 text-stone-400">
            {session.user.name ? `${session.user.name} · ` : ""}Active calls, reviews due, outcomes logged
          </p>
        </div>
        <Link href="/decisions/new">
          <Button>New call</Button>
        </Link>
      </div>

      <div className="mb-8 grid gap-4 md:grid-cols-3">
        <Card className="glow-ring border-stone-600/40">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm text-stone-500">Active</CardTitle>
            <Activity className="h-4 w-4 text-stone-500" />
          </CardHeader>
          <CardContent>
            <p className="font-mono-data text-4xl font-bold text-white">{activeCount}</p>
          </CardContent>
        </Card>
        <Card className="border-amber-500/20">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm text-stone-500">Reviews due</CardTitle>
            <Clock className="h-4 w-4 text-amber-400" />
          </CardHeader>
          <CardContent>
            <p className="font-mono-data text-4xl font-bold text-amber-300">{reviewDue.length}</p>
          </CardContent>
        </Card>
        <Card className="border-emerald-500/20">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm text-stone-500">Outcomes logged</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-amber-200/90" />
          </CardHeader>
          <CardContent>
            <p className="font-mono-data text-4xl font-bold text-stone-200">{completedCount}</p>
          </CardContent>
        </Card>
      </div>

      {reviewDue.length > 0 && (
        <Card className="mb-8 border-amber-500/30 bg-amber-500/5">
          <CardHeader>
            <CardTitle className="text-amber-200">Requires outcome review</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {reviewDue.map((decision) => (
              <div
                key={decision.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-stone-800/40 bg-stone-900/30 p-4"
              >
                <div>
                  <p className="font-medium text-white">{decision.title}</p>
                  <p className="font-mono-data text-xs text-stone-500">
                    Due {format(decision.reviewAt!, "MMM d, yyyy")}
                  </p>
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
            <div className="py-12 text-center">
              <p className="text-stone-400">No decisions logged yet. Start with your first high-stakes call.</p>
              <Link href="/decisions/new" className="mt-6 inline-block">
                <Button>Log first decision</Button>
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-stone-800/40">
              {decisions.map((decision) => {
                const status = deriveStatus(decision);
                return (
                  <li key={decision.id} className="flex items-center justify-between gap-4 py-4">
                    <div>
                      <Link
                        href={`/decisions/${decision.id}`}
                        className="font-medium text-stone-100 transition-colors hover:text-stone-300"
                      >
                        {decision.title}
                      </Link>
                      <p className="font-mono-data text-xs text-stone-500">
                        {format(decision.createdAt, "MMM d, yyyy")}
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
