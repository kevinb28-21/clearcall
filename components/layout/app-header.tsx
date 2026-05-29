import Link from "next/link";
import { auth, signOut } from "@/lib/auth";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/decisions", label: "Decisions" },
  { href: "/decisions/new", label: "New decision" },
];

export async function AppHeader() {
  const session = await auth();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href={session ? "/dashboard" : "/"} className="text-lg font-bold text-slate-900">
          ClearCall
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {session
            ? links.map((link) => (
                <Link key={link.href} href={link.href} className="text-sm text-slate-600 hover:text-slate-900">
                  {link.label}
                </Link>
              ))
            : (
              <>
                <Link href="/pricing" className="text-sm text-slate-600 hover:text-slate-900">
                  Pricing
                </Link>
                <Link href="/login" className="text-sm text-slate-600 hover:text-slate-900">
                  Log in
                </Link>
              </>
            )}
        </nav>
        <div className="flex items-center gap-2">
          {session ? (
            <>
              <span className="hidden text-sm text-slate-500 sm:inline">{session.user.email}</span>
              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/" });
                }}
              >
                <Button type="submit" variant="outline" size="sm">
                  Sign out
                </Button>
              </form>
            </>
          ) : (
            <Link href="/signup">
              <Button size="sm">Start free</Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
