import Link from "next/link";
import { Brain } from "lucide-react";
import { auth, signOut } from "@/lib/auth";
import { brand } from "@/lib/copy";
import { Button } from "@/components/ui/button";
import { AppNav } from "@/components/layout/app-nav";

export async function AppShell({
  children,
  plan,
  activeCount,
  activeLimit = 10,
}: {
  children: React.ReactNode;
  plan: string;
  activeCount: number;
  activeLimit?: number;
}) {
  const session = await auth();
  const usagePct = Math.min(100, Math.round((activeCount / activeLimit) * 100));

  return (
    <div className="relative z-10 flex min-h-[calc(100vh-4rem)]">
      <aside className="hidden w-56 shrink-0 border-r border-stone-800/50 bg-[#090a0c]/60 px-4 py-8 lg:block">
        <AppNav variant="sidebar" />
        <div className="mt-8 rounded-xl border border-stone-800/60 bg-stone-900/30 p-3">
          <p className="font-mono-data text-[10px] uppercase tracking-widest text-stone-500">Plan</p>
          <p className="mt-1 text-sm font-medium capitalize text-stone-200">{plan}</p>
          {plan === "free" && (
            <>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-stone-800">
                <div
                  className="h-full rounded-full bg-amber-500/70 transition-all"
                  style={{ width: `${usagePct}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-stone-500">
                {activeCount} / {activeLimit} active decisions
              </p>
              <Link href="/settings/billing" className="mt-2 block text-xs text-amber-200/90 hover:text-amber-100">
                Upgrade to Pro →
              </Link>
            </>
          )}
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="border-b border-stone-800/50 px-4 py-3 lg:hidden">
          <AppNav variant="mobile" />
        </div>
        <div className="flex-1">{children}</div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-between border-t border-stone-800/60 bg-[#090a0c]/95 px-4 py-2 backdrop-blur lg:hidden">
        <span className="truncate font-mono-data text-[10px] text-stone-500">{session?.user?.email}</span>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/" });
          }}
        >
          <Button type="submit" variant="ghost" size="sm">
            Sign out
          </Button>
        </form>
      </div>
    </div>
  );
}

export function AppTopBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-800/60 bg-[#090a0c]/80 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between px-4 lg:pl-4">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-800/60 ring-1 ring-stone-600/45">
            <Brain className="h-4 w-4 text-amber-200/90" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            {brand.name}
            <span className="ml-2 hidden font-mono-data text-xs font-normal text-stone-500 sm:inline">
              · {brand.platform}
            </span>
          </span>
        </Link>
      </div>
    </header>
  );
}
