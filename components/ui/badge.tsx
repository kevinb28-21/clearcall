import { cn } from "@/lib/utils";
import type { DecisionStatus } from "@prisma/client";

const styles: Record<DecisionStatus, string> = {
  DRAFT: "bg-stone-800/60 text-stone-400 ring-stone-600/40",
  ACTIVE: "bg-amber-900/25 text-amber-100/90 ring-amber-700/35",
  REVIEW_DUE: "bg-amber-950/40 text-amber-200/90 ring-amber-600/30",
  COMPLETED: "bg-stone-700/30 text-stone-300 ring-stone-500/35",
  ARCHIVED: "bg-stone-900/80 text-stone-500 ring-stone-700/30",
};

export function Badge({
  className,
  status,
  children,
}: {
  className?: string;
  status?: DecisionStatus;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ring-1 ring-inset",
        status ? styles[status] : "bg-stone-800/50 text-stone-300 ring-stone-600/35",
        className,
      )}
    >
      {children}
    </span>
  );
}
