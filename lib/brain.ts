/**
 * Company Brain integration client.
 *
 * ClearCall is the "Decisions" function of the Company Brain platform. The Brain
 * exposes a research layer (web search + page reading + synthesis) and a learning
 * layer (outcome evidence that compounds). This client lets the Decisions function
 * call those — *gracefully*: if `BRAIN_API_BASE` is unset or the Brain isn't
 * reachable, every call no-ops and ClearCall keeps working standalone.
 *
 * Only import this from server code (server actions / server components); it
 * reads server env and talks to the Brain over the network.
 */

const BASE = (
  process.env.BRAIN_API_BASE ||
  process.env.ENGINE_API_URL ||
  ""
).replace(/\/$/, "");

export function brainEnabled(): boolean {
  return BASE.length > 0;
}

export type BrainResearch = {
  query: string;
  results: { title: string; snippet: string; url: string; source?: string }[];
  summary: string | null;
};

/** Enrich a decision with Brain research. Returns null if the Brain is off/unreachable. */
export async function brainResearch(query: string): Promise<BrainResearch | null> {
  if (!BASE) return null;
  try {
    const res = await fetch(`${BASE}/api/research/deep`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, synthesize: true, use_llm: false, max_results: 5 }),
      signal: AbortSignal.timeout(15_000),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      query?: string;
      results?: BrainResearch["results"];
      summary?: string | null;
    };
    return {
      query: data.query ?? query,
      results: data.results ?? [],
      summary: data.summary ?? null,
    };
  } catch {
    return null;
  }
}

/** Feed an outcome/event into the Brain's learning evidence log. Best-effort. */
export async function brainLogEvidence(
  eventType: string,
  payload: Record<string, unknown>,
): Promise<boolean> {
  if (!BASE) return false;
  try {
    const res = await fetch(`${BASE}/api/learning/evidence`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event_type: eventType, payload }),
      signal: AbortSignal.timeout(8_000),
      cache: "no-store",
    });
    return res.ok;
  } catch {
    return false;
  }
}
