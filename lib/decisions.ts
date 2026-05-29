import { addDays, isBefore } from "date-fns";
import type { Decision, DecisionOption, DecisionStatus } from "@prisma/client";
import { iceScore } from "./utils";

export type DecisionWithOptions = Decision & { options: DecisionOption[] };

export function computeReviewDate(days: number) {
  return addDays(new Date(), days);
}

export function isReviewDue(decision: Pick<Decision, "reviewAt" | "outcomeRecordedAt">) {
  if (!decision.reviewAt || decision.outcomeRecordedAt) return false;
  return isBefore(decision.reviewAt, new Date());
}

export function deriveStatus(decision: Pick<Decision, "status" | "reviewAt" | "outcomeRecordedAt">): DecisionStatus {
  if (decision.outcomeRecordedAt) return "COMPLETED";
  if (isReviewDue(decision)) return "REVIEW_DUE";
  return decision.status;
}

export function rankIceOptions(options: DecisionOption[]) {
  return [...options]
    .map((option) => ({
      ...option,
      score: iceScore(option.impact, option.confidence, option.ease),
    }))
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
}

export function statusLabel(status: DecisionStatus) {
  const labels: Record<DecisionStatus, string> = {
    DRAFT: "Draft",
    ACTIVE: "Active",
    REVIEW_DUE: "Review due",
    COMPLETED: "Completed",
    ARCHIVED: "Archived",
  };
  return labels[status];
}
