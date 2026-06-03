import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { changePasswordAction, updateSettingsAction } from "@/lib/actions";
import { SettingsForms } from "@/components/settings/settings-forms";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; password?: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) return null;

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) return null;

  const params = await searchParams;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <p className="font-mono-data text-xs uppercase tracking-[0.2em] text-stone-500">Workspace</p>
      <h1 className="font-display mt-2 text-3xl font-bold text-white">Settings</h1>
      <p className="mt-2 text-stone-400">Profile, defaults, and credentials.</p>

      {params.saved && (
        <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-300">
          Profile updated.
        </p>
      )}
      {params.password && (
        <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-300">
          Password changed.
        </p>
      )}

      <SettingsForms
        user={{
          name: user.name ?? "",
          email: user.email,
          jobTitle: user.jobTitle ?? "",
          defaultReviewDays: user.defaultReviewDays,
          plan: user.plan,
        }}
        updateSettingsAction={updateSettingsAction}
        changePasswordAction={changePasswordAction}
      />

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Billing</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-stone-400">
          <p>
            Current plan: <span className="capitalize text-stone-200">{user.plan}</span>
          </p>
          <Link href="/settings/billing" className="mt-3 inline-block text-amber-200/90 hover:text-amber-100">
            Manage plan →
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
