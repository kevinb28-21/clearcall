import Link from "next/link";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { deriveStatus, rankIceOptions, statusLabel } from "@/lib/decisions";
import type { DecisionWithOptions } from "@/lib/decisions";

export function DecisionDetail({ decision }: { decision: DecisionWithOptions }) {
  const status = deriveStatus(decision);
  const ranked = decision.framework === "ICE" ? rankIceOptions(decision.options) : decision.options;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Badge status={status}>{statusLabel(status)}</Badge>
            <span className="text-sm text-slate-500">{decision.framework.replace("_", " ")}</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900">{decision.title}</h1>
          <p className="mt-2 text-slate-600">Created {format(decision.createdAt, "MMM d, yyyy")}</p>
        </div>
        <Link href="/decisions" className="text-sm text-emerald-700 hover:underline">
          Back to list
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Context</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-wrap text-slate-700">{decision.context}</p>
        </CardContent>
      </Card>

      {ranked.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Options</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {ranked.map((option) => (
              <div key={option.id} className="rounded-lg border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-medium text-slate-900">{option.label}</h3>
                  {"score" in option && typeof option.score === "number" && (
                    <span className="text-sm font-medium text-emerald-700">ICE {option.score}</span>
                  )}
                </div>
                {option.description && <p className="mt-2 text-sm text-slate-600">{option.description}</p>}
                {option.pros && (
                  <p className="mt-2 text-sm text-slate-700">
                    <span className="font-medium">Pros:</span> {option.pros}
                  </p>
                )}
                {option.cons && (
                  <p className="mt-1 text-sm text-slate-700">
                    <span className="font-medium">Cons:</span> {option.cons}
                  </p>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {(decision.chosenOption || decision.rationale) && (
        <Card>
          <CardHeader>
            <CardTitle>Decision record</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-slate-700">
            {decision.chosenOption && (
              <p>
                <span className="font-medium">Chosen:</span> {decision.chosenOption}
              </p>
            )}
            {decision.rationale && (
              <p className="whitespace-pre-wrap">
                <span className="font-medium">Rationale:</span> {decision.rationale}
              </p>
            )}
            {decision.confidence && (
              <p>
                <span className="font-medium">Confidence:</span> {decision.confidence}/10
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {decision.outcomeRecordedAt ? (
        <Card>
          <CardHeader>
            <CardTitle>Outcome review</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-slate-700">
            <p>
              <span className="font-medium">Rating:</span> {decision.outcomeRating}
            </p>
            <p className="whitespace-pre-wrap">{decision.outcomeNotes}</p>
            <p className="text-sm text-slate-500">
              Recorded {format(decision.outcomeRecordedAt, "MMM d, yyyy")}
            </p>
          </CardContent>
        </Card>
      ) : (
        decision.reviewAt && (
          <Card>
            <CardHeader>
              <CardTitle>Scheduled review</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-700">Review due {format(decision.reviewAt, "MMM d, yyyy")}</p>
            </CardContent>
          </Card>
        )
      )}
    </div>
  );
}
