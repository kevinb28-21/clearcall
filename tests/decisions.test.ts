import { describe, expect, it } from "vitest";
import { iceScore } from "../lib/utils";
import { deriveStatus, isReviewDue, rankIceOptions } from "../lib/decisions";
import { createDecisionSchema } from "../lib/validations";

describe("iceScore", () => {
  it("multiplies impact, confidence, and ease", () => {
    expect(iceScore(8, 7, 6)).toBe(336);
  });

  it("returns null when values missing", () => {
    expect(iceScore(8, null, 6)).toBeNull();
  });
});

describe("rankIceOptions", () => {
  it("sorts options by ICE score descending", () => {
    const ranked = rankIceOptions([
      { id: "1", decisionId: "d", label: "A", description: null, impact: 5, confidence: 5, ease: 5, pros: null, cons: null, sortOrder: 0 },
      { id: "2", decisionId: "d", label: "B", description: null, impact: 9, confidence: 9, ease: 9, pros: null, cons: null, sortOrder: 1 },
    ]);
    expect(ranked[0].label).toBe("B");
  });
});

describe("review status", () => {
  it("marks review due when date passed and no outcome", () => {
    const past = new Date();
    past.setDate(past.getDate() - 1);
    expect(isReviewDue({ reviewAt: past, outcomeRecordedAt: null })).toBe(true);
    expect(deriveStatus({ status: "ACTIVE", reviewAt: past, outcomeRecordedAt: null })).toBe("REVIEW_DUE");
  });
});

describe("createDecisionSchema", () => {
  it("accepts valid decision payload", () => {
    const result = createDecisionSchema.safeParse({
      title: "Test decision",
      context: "Enough context to revisit this later with clarity.",
      framework: "FREEFORM",
      reviewInDays: 14,
    });
    expect(result.success).toBe(true);
  });

  it("rejects short titles", () => {
    const result = createDecisionSchema.safeParse({
      title: "No",
      context: "Enough context to revisit this later with clarity.",
      framework: "FREEFORM",
      reviewInDays: 14,
    });
    expect(result.success).toBe(false);
  });
});
