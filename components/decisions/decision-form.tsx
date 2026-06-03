"use client";

import { useState } from "react";
import type { Decision, DecisionOption } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { createDecisionAction } from "@/lib/actions";
import { parseDecisionMetadata } from "@/lib/metadata";

type OptionRow = {
  label: string;
  description: string;
  impact: string;
  confidence: string;
  ease: string;
  pros: string;
  cons: string;
};

const emptyOption = (): OptionRow => ({
  label: "",
  description: "",
  impact: "5",
  confidence: "5",
  ease: "5",
  pros: "",
  cons: "",
});

type DecisionFormProps = {
  mode?: "create" | "edit";
  decisionId?: string;
  initial?: Decision & { options: DecisionOption[] };
  submitAction?: (formData: FormData) => Promise<{ error?: string } | void>;
  defaultReviewDays?: number;
};

function mapOptionsFromDb(options: DecisionOption[]): OptionRow[] {
  if (options.length === 0) return [emptyOption(), emptyOption()];
  return options.map((o) => ({
    label: o.label,
    description: o.description ?? "",
    impact: String(o.impact ?? 5),
    confidence: String(o.confidence ?? 5),
    ease: String(o.ease ?? 5),
    pros: o.pros ?? "",
    cons: o.cons ?? "",
  }));
}

export function DecisionForm({
  mode = "create",
  initial,
  submitAction,
  defaultReviewDays = 14,
}: DecisionFormProps) {
  const meta = initial?.framework === "REVERSIBILITY" ? parseDecisionMetadata(initial.metadata) : null;

  const [framework, setFramework] = useState<"ICE" | "PROS_CONS" | "REVERSIBILITY" | "FREEFORM">(
    (initial?.framework as "ICE" | "PROS_CONS" | "REVERSIBILITY" | "FREEFORM") ?? "ICE",
  );
  const [options, setOptions] = useState<OptionRow[]>(
    initial?.options ? mapOptionsFromDb(initial.options) : [emptyOption(), emptyOption()],
  );
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const showIce = framework === "ICE";
  const showProsCons = framework === "PROS_CONS";
  const showReversibility = framework === "REVERSIBILITY";

  const createdAt = initial?.createdAt ? new Date(initial.createdAt) : null;
  const reviewAt = initial?.reviewAt ? new Date(initial.reviewAt) : null;
  const reviewDaysDefault =
    reviewAt && createdAt
      ? Math.max(1, Math.round((reviewAt.getTime() - createdAt.getTime()) / (1000 * 60 * 60 * 24)))
      : defaultReviewDays;

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setError(null);
    formData.set("framework", framework);
    if (showIce || showProsCons) {
      formData.set("options", JSON.stringify(options.filter((o) => o.label.trim())));
    }
    const action = submitAction ?? createDecisionAction;
    const result = await action(formData);
    if (result?.error) {
      setError(result.error);
      setPending(false);
    }
  }

  return (
    <form action={handleSubmit} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="title">Decision title</Label>
          <Input id="title" name="title" defaultValue={initial?.title} placeholder="Hire senior engineer vs contractor" required />
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="context">Context</Label>
          <Textarea
            id="context"
            name="context"
            defaultValue={initial?.context}
            placeholder="What is at stake, what constraints matter, and what would success look like?"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="framework">Framework</Label>
          <Select
            id="framework"
            name="framework"
            value={framework}
            onChange={(e) =>
              setFramework(e.target.value as "ICE" | "PROS_CONS" | "REVERSIBILITY" | "FREEFORM")
            }
          >
            <option value="ICE">ICE scoring</option>
            <option value="PROS_CONS">Pros / cons</option>
            <option value="REVERSIBILITY">Reversibility check</option>
            <option value="FREEFORM">Freeform journal</option>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="reviewInDays">Review in (days)</Label>
          <Input
            id="reviewInDays"
            name="reviewInDays"
            type="number"
            min={1}
            max={365}
            defaultValue={reviewDaysDefault}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="stakes">Stakes</Label>
          <Input id="stakes" name="stakes" defaultValue={initial?.stakes ?? ""} placeholder="High / medium / low" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="confidence">Confidence (1-10)</Label>
          <Input
            id="confidence"
            name="confidence"
            type="number"
            min={1}
            max={10}
            defaultValue={initial?.confidence ?? undefined}
          />
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="tags">Tags (comma-separated)</Label>
          <Input id="tags" name="tags" defaultValue={initial?.tags ?? ""} placeholder="hiring, product, q2" />
        </div>
      </div>

      {showReversibility && (
        <div className="space-y-4 rounded-xl border border-white/10 p-4">
          <h3 className="font-display font-medium text-white">Reversibility lens</h3>
          <div className="space-y-2">
            <Label htmlFor="reversibilityType">Door type</Label>
            <Select
              id="reversibilityType"
              name="reversibilityType"
              defaultValue={meta?.reversibilityType ?? ""}
            >
              <option value="">Select…</option>
              <option value="two_way">Two-way door (easy to reverse)</option>
              <option value="one_way">One-way door (hard to reverse)</option>
              <option value="hard_to_reverse">Effectively irreversible</option>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="reversalCost">Cost to reverse</Label>
            <Textarea
              id="reversalCost"
              name="reversalCost"
              defaultValue={meta?.reversalCost ?? ""}
              placeholder="Time, capital, reputation, team morale…"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="earlySignals">Early warning signals</Label>
            <Textarea
              id="earlySignals"
              name="earlySignals"
              defaultValue={meta?.earlySignals ?? ""}
              placeholder="What would make you revisit this call in 30 days?"
            />
          </div>
        </div>
      )}

      {(showIce || showProsCons) && (
        <div className="space-y-4 rounded-xl border border-white/10 p-4">
          <h3 className="font-display font-medium text-white">Options</h3>
          {options.map((option, index) => (
            <div key={index} className="grid gap-3 rounded-xl border border-stone-800/40 bg-white/[0.02] p-4 md:grid-cols-2">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor={`option-${index}-label`}>Option {index + 1}</Label>
                <Input
                  id={`option-${index}-label`}
                  value={option.label}
                  onChange={(e) => {
                    const next = [...options];
                    next[index] = { ...next[index], label: e.target.value };
                    setOptions(next);
                  }}
                  placeholder="Option label"
                />
              </div>
              {showIce && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor={`option-${index}-impact`}>Impact (1-10)</Label>
                    <Input
                      id={`option-${index}-impact`}
                      type="number"
                      min={1}
                      max={10}
                      value={option.impact}
                      onChange={(e) => {
                        const next = [...options];
                        next[index] = { ...next[index], impact: e.target.value };
                        setOptions(next);
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`option-${index}-confidence`}>Confidence (1-10)</Label>
                    <Input
                      id={`option-${index}-confidence`}
                      type="number"
                      min={1}
                      max={10}
                      value={option.confidence}
                      onChange={(e) => {
                        const next = [...options];
                        next[index] = { ...next[index], confidence: e.target.value };
                        setOptions(next);
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`option-${index}-ease`}>Ease (1-10)</Label>
                    <Input
                      id={`option-${index}-ease`}
                      type="number"
                      min={1}
                      max={10}
                      value={option.ease}
                      onChange={(e) => {
                        const next = [...options];
                        next[index] = { ...next[index], ease: e.target.value };
                        setOptions(next);
                      }}
                    />
                  </div>
                </>
              )}
              {showProsCons && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor={`option-${index}-pros`}>Pros</Label>
                    <Textarea
                      id={`option-${index}-pros`}
                      value={option.pros}
                      onChange={(e) => {
                        const next = [...options];
                        next[index] = { ...next[index], pros: e.target.value };
                        setOptions(next);
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`option-${index}-cons`}>Cons</Label>
                    <Textarea
                      id={`option-${index}-cons`}
                      value={option.cons}
                      onChange={(e) => {
                        const next = [...options];
                        next[index] = { ...next[index], cons: e.target.value };
                        setOptions(next);
                      }}
                    />
                  </div>
                </>
              )}
            </div>
          ))}
          <Button type="button" variant="outline" size="sm" onClick={() => setOptions([...options, emptyOption()])}>
            Add option
          </Button>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="chosenOption">Chosen path (optional now)</Label>
          <Input
            id="chosenOption"
            name="chosenOption"
            defaultValue={initial?.chosenOption ?? ""}
            placeholder="What you decided, if already known"
          />
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="rationale">Rationale</Label>
          <Textarea
            id="rationale"
            name="rationale"
            defaultValue={initial?.rationale ?? ""}
            placeholder="Why this call, what you are optimizing for"
          />
        </div>
      </div>

      {error && <p className="text-sm text-rose-300">{error}</p>}

      <Button type="submit" disabled={pending}>
        {pending ? "Saving..." : mode === "edit" ? "Save changes" : "Save decision"}
      </Button>
    </form>
  );
}
