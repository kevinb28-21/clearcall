import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function BillingPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const user = await prisma.user.findUnique({ where: { id: session.user.id }, select: { plan: true } });
  const plan = user?.plan ?? "free";

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <p className="font-mono-data text-xs uppercase tracking-[0.2em] text-stone-500">Billing</p>
      <h1 className="font-display mt-2 text-3xl font-bold text-white">Plan & usage</h1>
      <p className="mt-2 text-stone-400">Stripe checkout is not connected in this demo — compare tiers and upgrade when ready.</p>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="capitalize">{plan} plan</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-stone-400">
          <p>
            Free includes search, all frameworks, scheduled reviews, insights, and up to 10 active decisions. Pro
            removes the cap and adds export (roadmap).
          </p>
          <Link href="/pricing">
            <Button>Compare plans</Button>
          </Link>
          <Link href="/settings" className="block text-amber-200/90 hover:text-amber-100">
            ← Back to settings
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
