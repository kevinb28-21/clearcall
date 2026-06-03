import Link from "next/link";
import { Brain } from "lucide-react";
import { auth, signOut } from "@/lib/auth";
import { brand } from "@/lib/copy";
import { Button } from "@/components/ui/button";

const appLinks = [
  { href: "/dashboard", label: "Overview" },
  { href: "/decisions", label: "Decisions" },
  { href: "/decisions/new", label: "New decision" },
];

export async function AppHeader({ variant }: { variant: "marketing" | "app" }) {
  const session = await auth();

  return (
    <header className="sticky top-0 z-50 border-b border-stone-800/60 bg-[#090a0c]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href={session ? "/dashboard" : "/"} className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-800/60 ring-1 ring-stone-600/45">
            <Brain className="h-4 w-4 text-amber-200/90" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white">{brand.name}</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {session && variant === "app"
            ? appLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-stone-500 transition-colors hover:text-stone-200"
                >
                  {link.label}
                </Link>
              ))
            : (
              <>
                <Link href="/features" className="text-sm text-stone-500 transition-colors hover:text-stone-200">
                  Features
                </Link>
                <Link href="/pricing" className="text-sm text-stone-500 transition-colors hover:text-stone-200">
                  Pricing
                </Link>
                <Link href="/security" className="text-sm text-stone-500 transition-colors hover:text-stone-200">
                  Security
                </Link>
                <Link href="/about" className="text-sm text-stone-500 transition-colors hover:text-stone-200">
                  About
                </Link>
                <Link href="/login" className="text-sm text-stone-500 transition-colors hover:text-stone-200">
                  Sign in
                </Link>
              </>
            )}
        </nav>
        <div className="flex items-center gap-3">
          {session ? (
            <>
              <span className="hidden font-mono-data text-xs text-stone-500 sm:inline">{session.user.email}</span>
              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/" });
                }}
              >
                <Button type="submit" variant="secondary" size="sm">
                  Sign out
                </Button>
              </form>
            </>
          ) : (
            <Link href="/signup">
              <Button size="sm">Get started</Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
