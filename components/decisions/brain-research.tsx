"use client";

import { useState, useTransition } from "react";
import { researchDecisionAction } from "@/lib/actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ResearchResult = { title: string; url: string; snippet: string };

export function BrainResearch({ decisionId }: { decisionId: string }) {
  const [pending, startTransition] = useTransition();
  const [summary, setSummary] = useState<string | null>(null);
  const [results, setResults] = useState<ResearchResult[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [ran, setRan] = useState(false);

  const run = () => {
    setMessage(null);
    startTransition(async () => {
      const res = await researchDecisionAction(decisionId);
      setRan(true);
      if ("error" in res) {
        setMessage(res.error);
        return;
      }
      if (res.enabled === false) {
        setMessage("Connect the Company Brain (set BRAIN_API_BASE) to research decisions.");
        return;
      }
      setSummary(res.summary);
      setResults(res.results);
      if (!res.summary && res.results.length === 0) {
        setMessage("No research found for this decision.");
      }
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-3">
        <CardTitle>Brain research</CardTitle>
        <button
          type="button"
          onClick={run}
          disabled={pending}
          className="rounded-lg border border-amber-200/30 bg-amber-200/10 px-3 py-1.5 text-sm text-amber-100 transition hover:bg-amber-200/20 disabled:opacity-50"
        >
          {pending ? "Researching…" : ran ? "Re-run research" : "Research this decision"}
        </button>
      </CardHeader>
      <CardContent className="space-y-3 text-stone-300">
        {!ran && !pending && (
          <p className="text-sm text-stone-500">
            Pull web research and synthesis from the Company Brain to pressure-test this call.
          </p>
        )}
        {message && <p className="text-sm text-stone-400">{message}</p>}
        {summary && <p className="whitespace-pre-wrap text-sm leading-relaxed">{summary}</p>}
        {results.length > 0 && (
          <ul className="space-y-2">
            {results.map((r, i) => (
              <li key={`${r.url}-${i}`} className="border-l-2 border-white/10 pl-3">
                {r.url ? (
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-amber-200/90 hover:text-amber-100"
                  >
                    {r.title || r.url}
                  </a>
                ) : (
                  <span className="text-sm text-stone-300">{r.title}</span>
                )}
                {r.snippet && <p className="mt-0.5 text-xs text-stone-500">{r.snippet}</p>}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
