import Link from "next/link";
import { format } from "date-fns";
import type { Prisma } from "@prisma/client";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deriveStatus, statusLabel } from "@/lib/decisions";
import { searchQuerySchema } from "@/lib/validations";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DecisionsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; filter?: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) return null;

  const { q, filter } = await searchParams;
  const parsedQ = searchQuerySchema.safeParse(q?.trim());
  const query = parsedQ.success && parsedQ.data ? parsedQ.data : "";
  const archivedOnly = filter === "archived";

  const where: Prisma.DecisionWhereInput = {
    userId: session.user.id,
    status: archivedOnly ? "ARCHIVED" : { not: "ARCHIVED" },
  };

  if (query) {
    where.OR = [
      { title: { contains: query } },
      { context: { contains: query } },
      { tags: { contains: query } },
    ];
  }

  const decisions = await prisma.decision.findMany({
    where,
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="font-mono-data text-xs uppercase tracking-[0.2em] text-stone-500">Archive</p>
          <h1 className="font-display mt-2 text-3xl font-bold text-white">Decision memory</h1>
          <p className="mt-2 text-stone-400">
            {archivedOnly ? "Restored decisions stay in your intelligence layer." : "Search every active call you have logged."}
          </p>
        </div>
        <Link href="/decisions/new">
          <Button>New call</Button>
        </Link>
      </div>

      <div className="mb-4 flex gap-2">
        <Link
          href="/decisions"
          className={`rounded-full px-3 py-1.5 text-sm ${!archivedOnly ? "bg-amber-500/15 text-amber-100 ring-1 ring-amber-500/30" : "text-stone-500 hover:text-stone-300"}`}
        >
          Active
        </Link>
        <Link
          href="/decisions?filter=archived"
          className={`rounded-full px-3 py-1.5 text-sm ${archivedOnly ? "bg-amber-500/15 text-amber-100 ring-1 ring-amber-500/30" : "text-stone-500 hover:text-stone-300"}`}
        >
          Archived
        </Link>
      </div>

      <form method="get" className="mb-6 flex gap-2" role="search">
        {archivedOnly && <input type="hidden" name="filter" value="archived" />}
        <Input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Search title, context, tags..."
          aria-label="Search decisions"
          className="flex-1"
        />
        <Button type="submit" variant="secondary">
          Search
        </Button>
        {query && (
          <Link href="/decisions">
            <Button type="button" variant="ghost">
              Clear
            </Button>
          </Link>
        )}
      </form>

      <Card>
        <CardHeader>
          <CardTitle>
            {query ? `Results · ${decisions.length}` : `All decisions · ${decisions.length}`}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {decisions.length === 0 ? (
            <p className="py-8 text-center text-stone-400">
              {query ? "No matches in your archive." : "No decisions logged yet."}
            </p>
          ) : (
            <ul className="divide-y divide-stone-800/40">
              {decisions.map((decision) => {
                const status = deriveStatus(decision);
                return (
                  <li key={decision.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
                    <div>
                      <Link
                        href={`/decisions/${decision.id}`}
                        className="text-lg font-medium text-stone-100 transition-colors hover:text-stone-300"
                      >
                        {decision.title}
                      </Link>
                      <p className="font-mono-data text-xs text-stone-500">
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
