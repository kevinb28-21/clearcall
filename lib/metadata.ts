export type ReversibilityMeta = {
  reversibilityType?: "one_way" | "two_way" | "hard_to_reverse";
  reversalCost?: string;
  earlySignals?: string;
};

export function parseDecisionMetadata(raw: string): ReversibilityMeta {
  try {
    const parsed = JSON.parse(raw || "{}") as ReversibilityMeta;
    return parsed ?? {};
  } catch {
    return {};
  }
}

export function buildReversibilityMetadata(formData: FormData): string {
  const reversibilityType = formData.get("reversibilityType");
  const reversalCost = String(formData.get("reversalCost") ?? "").trim();
  const earlySignals = String(formData.get("earlySignals") ?? "").trim();
  const meta: ReversibilityMeta = {};
  if (typeof reversibilityType === "string" && reversibilityType) {
    meta.reversibilityType = reversibilityType as ReversibilityMeta["reversibilityType"];
  }
  if (reversalCost) meta.reversalCost = reversalCost.slice(0, 2000);
  if (earlySignals) meta.earlySignals = earlySignals.slice(0, 2000);
  return JSON.stringify(meta);
}
