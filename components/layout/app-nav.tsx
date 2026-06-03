"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CircleHelp,
  LayoutDashboard,
  ListChecks,
  Plus,
  Settings,
} from "lucide-react";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/decisions", label: "Decisions", icon: ListChecks },
  { href: "/decisions/new", label: "New call", icon: Plus },
  { href: "/insights", label: "Insights", icon: BarChart3 },
  { href: "/help", label: "Help", icon: CircleHelp },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppNav({ variant }: { variant: "sidebar" | "mobile" }) {
  const pathname = usePathname();
  const base =
    variant === "sidebar"
      ? "flex flex-col gap-1"
      : "flex gap-1 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

  return (
    <nav className={base} aria-label="App navigation">
      {links.map(({ href, label, icon: Icon }) => {
        const active =
          pathname === href ||
          (href !== "/dashboard" && href !== "/decisions/new" && pathname.startsWith(href));
        const className =
          variant === "sidebar"
            ? `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                active
                  ? "bg-amber-500/10 text-amber-100 ring-1 ring-amber-500/25"
                  : "text-stone-400 hover:bg-white/5 hover:text-stone-200"
              }`
            : `flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-xs font-medium transition-colors ${
                active
                  ? "bg-amber-500/15 text-amber-100 ring-1 ring-amber-500/30"
                  : "bg-stone-900/80 text-stone-400 ring-1 ring-stone-800"
              }`;

        return (
          <Link key={href} href={href} className={className}>
            <Icon className={variant === "sidebar" ? "h-4 w-4 shrink-0" : "h-3.5 w-3.5"} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
