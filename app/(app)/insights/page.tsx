import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { buildInsights } from "@/lib/insights";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function InsightsPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const decisions = await prisma.decision.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  const insight = buildInsights(decisions);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="font-mono-data text-xs uppercase tracking-[0.2em] text-stone-500">Intelligence</p>
      <h1 className="font-display mt-2 text-3xl font-bold text-white">Insights</h1>
      <p className="mt-2 text-stone-400">Patterns from your logged calls and recorded outcomes.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total logged", value: insight.total },
          { label: "Active", value: insight.active },
          { label: "Review due", value: insight.reviewDue },
          { label: "Archived", value: insight.archived },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="pt-6">
              <p className="font-mono-data text-xs uppercase text-stone-500">{stat.label}</p>
              <p className="font-display mt-2 text-3xl font-bold text-white">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Outcome mix</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-stone-400">
            {(["GREAT", "OK", "REGRET", "TOO_EARLY"] as const).map((k) => (
              <div key={k} className="flex justify-between">
                <span>{k.replace("_", " ")}</span>
                <span className="text-stone-200">{insight.outcomeCounts[k]}</span>
              </div>
            ))}
            {insight.regretRate != null && (
              <p className="mt-4 border-t border-stone-800/40 pt-4">
                Regret rate: <span className="text-amber-200/90">{insight.regretRate}%</span> of rated outcomes
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Framework usage</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-stone-400">
            {Object.entries(insight.frameworkCounts).map(([fw, count]) => (
              <div key={fw} className="flex justify-between">
                <span>{fw}</span>
                <span className="text-stone-200">{count}</span>
              </div>
            ))}
            {insight.avgConfidence != null && (
              <p className="mt-4 border-t border-stone-800/40 pt-4">
                Avg confidence at log time: <span className="text-stone-200">{insight.avgConfidence}/10</span>
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Top tags</CardTitle>
          </CardHeader>
          <CardContent>
            {insight.tagCounts.length === 0 ? (
              <p className="text-sm text-stone-500">Add comma-separated tags when logging calls to see clusters here.</p>
            ) : (
              <ul className="flex flex-wrap gap-2">
                {insight.tagCounts.map(({ tag, count }) => (
                  <li
                    key={tag}
                    className="rounded-full border border-stone-700/60 bg-stone-900/50 px-3 py-1 text-sm text-stone-300"
                  >
                    {tag} <span className="text-stone-500">({count})</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      {insight.total === 0 && (
        <p className="mt-8 text-center text-stone-500">
          <Link href="/decisions/new" className="text-amber-200/90 hover:text-amber-100">
            Log your first decision
          </Link>{" "}
          to populate insights.
        </p>
      )}
    </div>
  );
}
