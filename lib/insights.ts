import type { Decision, ReviewOutcome } from "@prisma/client";

export type InsightSummary = {
  total: number;
  active: number;
  reviewDue: number;
  completed: number;
  archived: number;
  outcomeCounts: Record<ReviewOutcome, number>;
  regretRate: number | null;
  avgConfidence: number | null;
  frameworkCounts: Record<string, number>;
  tagCounts: { tag: string; count: number }[];
  reviewsOnTime: number;
  reviewsLate: number;
};

export function buildInsights(decisions: Decision[]): InsightSummary {
  const outcomeCounts: Record<ReviewOutcome, number> = {
    GREAT: 0,
    OK: 0,
    REGRET: 0,
    TOO_EARLY: 0,
  };

  const frameworkCounts: Record<string, number> = {};
  const tagMap = new Map<string, number>();
  let confidenceSum = 0;
  let confidenceN = 0;
  let reviewsOnTime = 0;
  let reviewsLate = 0;

  let active = 0;
  let reviewDue = 0;
  let completed = 0;
  let archived = 0;

  const now = Date.now();

  for (const d of decisions) {
    if (d.status === "ARCHIVED") archived++;
    else if (d.outcomeRecordedAt) completed++;
    else if (d.reviewAt && d.reviewAt.getTime() < now) reviewDue++;
    else active++;

    frameworkCounts[d.framework] = (frameworkCounts[d.framework] ?? 0) + 1;

    if (d.tags) {
      for (const tag of d.tags.split(",").map((t) => t.trim()).filter(Boolean)) {
        tagMap.set(tag, (tagMap.get(tag) ?? 0) + 1);
      }
    }

    if (d.confidence != null) {
      confidenceSum += d.confidence;
      confidenceN++;
    }

    if (d.outcomeRecordedAt && d.outcomeRating) {
      outcomeCounts[d.outcomeRating]++;
      if (d.reviewAt) {
        if (d.outcomeRecordedAt <= d.reviewAt) reviewsOnTime++;
        else reviewsLate++;
      }
    }
  }

  const rated = outcomeCounts.GREAT + outcomeCounts.OK + outcomeCounts.REGRET + outcomeCounts.TOO_EARLY;
  const regretRate = rated > 0 ? Math.round((outcomeCounts.REGRET / rated) * 100) : null;

  const tagCounts = [...tagMap.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  return {
    total: decisions.length,
    active,
    reviewDue,
    completed,
    archived,
    outcomeCounts,
    regretRate,
    avgConfidence: confidenceN > 0 ? Math.round((confidenceSum / confidenceN) * 10) / 10 : null,
    frameworkCounts,
    tagCounts,
    reviewsOnTime,
    reviewsLate,
  };
}
