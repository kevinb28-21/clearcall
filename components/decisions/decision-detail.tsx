import Link from "next/link";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { deriveStatus, rankIceOptions, statusLabel } from "@/lib/decisions";
import type { DecisionWithOptions } from "@/lib/decisions";
import { parseDecisionMetadata } from "@/lib/metadata";
import { BrainResearch } from "@/components/decisions/brain-research";

export function DecisionDetail({ decision }: { decision: DecisionWithOptions }) {
  const status = deriveStatus(decision);
  const ranked = decision.framework === "ICE" ? rankIceOptions(decision.options) : decision.options;
  const meta = decision.framework === "REVERSIBILITY" ? parseDecisionMetadata(decision.metadata) : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Badge status={status}>{statusLabel(status)}</Badge>
            <span className="font-mono-data text-xs uppercase tracking-wider text-stone-500">
              {decision.framework.replace("_", " ")}
            </span>
          </div>
          <h1 className="font-display text-3xl font-bold text-white">{decision.title}</h1>
          <p className="mt-2 font-mono-data text-sm text-stone-500">
            Logged {format(decision.createdAt, "MMM d, yyyy")}
          </p>
        </div>
        <Link href="/decisions" className="text-sm text-amber-200/90 hover:text-amber-100">
          ← All decisions
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Context</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-wrap leading-relaxed text-stone-300">{decision.context}</p>
        </CardContent>
      </Card>

      {ranked.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Options analyzed</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {ranked.map((option) => (
              <div key={option.id} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-medium text-white">{option.label}</h3>
                  {"score" in option && typeof option.score === "number" && (
                    <span className="font-mono-data text-sm font-semibold text-amber-200/90">ICE {option.score}</span>
                  )}
                </div>
                {option.description && <p className="mt-2 text-sm text-stone-500">{option.description}</p>}
                {option.pros && (
                  <p className="mt-2 text-sm text-stone-300">
                    <span className="text-stone-400">Pros:</span> {option.pros}
                  </p>
                )}
                {option.cons && (
                  <p className="mt-1 text-sm text-stone-300">
                    <span className="text-stone-400">Cons:</span> {option.cons}
                  </p>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {meta && (meta.reversibilityType || meta.reversalCost || meta.earlySignals) && (
        <Card>
          <CardHeader>
            <CardTitle>Reversibility</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-stone-300">
            {meta.reversibilityType && (
              <p>
                <span className="text-stone-500">Door type · </span>
                {meta.reversibilityType.replace(/_/g, " ")}
              </p>
            )}
            {meta.reversalCost && (
              <p className="whitespace-pre-wrap">
                <span className="text-stone-500">Cost to reverse · </span>
                {meta.reversalCost}
              </p>
            )}
            {meta.earlySignals && (
              <p className="whitespace-pre-wrap">
                <span className="text-stone-500">Early signals · </span>
                {meta.earlySignals}
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {(decision.chosenOption || decision.rationale) && (
        <Card>
          <CardHeader>
            <CardTitle>The call</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-stone-300">
            {decision.chosenOption && (
              <p>
                <span className="text-stone-500">Chosen · </span>
                {decision.chosenOption}
              </p>
            )}
            {decision.rationale && (
              <p className="whitespace-pre-wrap">
                <span className="text-stone-500">Rationale · </span>
                {decision.rationale}
              </p>
            )}
            {decision.confidence && (
              <p>
                <span className="text-stone-500">Confidence · </span>
                <span className="font-mono-data text-amber-200/90">{decision.confidence}/10</span>
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {!decision.outcomeRecordedAt && <BrainResearch decisionId={decision.id} />}

      {decision.outcomeRecordedAt ? (
        <Card className="border-emerald-500/20">
          <CardHeader>
            <CardTitle>Outcome recorded</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-stone-300">
            <p>
              <span className="text-stone-500">Rating · </span>
              {decision.outcomeRating}
            </p>
            <p className="whitespace-pre-wrap">{decision.outcomeNotes}</p>
            <p className="font-mono-data text-xs text-stone-500">
              {format(decision.outcomeRecordedAt, "MMM d, yyyy")}
            </p>
          </CardContent>
        </Card>
      ) : (
        decision.reviewAt && (
          <Card>
            <CardHeader>
              <CardTitle>Review orbit</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-stone-300">Review due {format(decision.reviewAt, "MMM d, yyyy")}</p>
            </CardContent>
          </Card>
        )
      )}
    </div>
  );
}
