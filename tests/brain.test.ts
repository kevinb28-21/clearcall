import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// lib/brain reads BRAIN_API_BASE at module load, so we re-import per case.
const ORIGINAL = process.env.BRAIN_API_BASE;

afterEach(() => {
  if (ORIGINAL === undefined) delete process.env.BRAIN_API_BASE;
  else process.env.BRAIN_API_BASE = ORIGINAL;
  vi.restoreAllMocks();
  vi.resetModules();
});

describe("brain client (graceful, optional)", () => {
  it("is disabled and no-ops when BRAIN_API_BASE is unset", async () => {
    delete process.env.BRAIN_API_BASE;
    vi.resetModules();
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const { brainEnabled, brainResearch, brainLogEvidence } = await import("@/lib/brain");

    expect(brainEnabled()).toBe(false);
    expect(await brainResearch("anything")).toBeNull();
    expect(await brainLogEvidence("decision_outcome", { rating: "good" })).toBe(false);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("returns null from research when the Brain errors, without throwing", async () => {
    process.env.BRAIN_API_BASE = "http://brain.local";
    vi.resetModules();
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("network down"));
    const { brainEnabled, brainResearch } = await import("@/lib/brain");

    expect(brainEnabled()).toBe(true);
    expect(await brainResearch("scaling decision")).toBeNull();
  });

  it("parses a successful research response", async () => {
    process.env.BRAIN_API_BASE = "http://brain.local";
    vi.resetModules();
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({ query: "q", results: [{ title: "T", snippet: "S", url: "u" }], summary: "ok" }),
        { status: 200 },
      ),
    );
    const { brainResearch } = await import("@/lib/brain");
    const out = await brainResearch("q");
    expect(out?.summary).toBe("ok");
    expect(out?.results[0].title).toBe("T");
  });
});
