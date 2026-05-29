"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { createDecisionAction } from "@/lib/actions";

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

export function DecisionForm() {
  const [framework, setFramework] = useState("ICE");
  const [options, setOptions] = useState<OptionRow[]>([emptyOption(), emptyOption()]);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const showIce = framework === "ICE";
  const showProsCons = framework === "PROS_CONS";

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setError(null);
    formData.set("framework", framework);
    if (showIce || showProsCons) {
      formData.set("options", JSON.stringify(options.filter((o) => o.label.trim())));
    }
    const result = await createDecisionAction(formData);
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
          <Input id="title" name="title" placeholder="Hire senior engineer vs contractor" required />
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="context">Context</Label>
          <Textarea
            id="context"
            name="context"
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
            onChange={(e) => setFramework(e.target.value)}
          >
            <option value="ICE">ICE scoring</option>
            <option value="PROS_CONS">Pros / cons</option>
            <option value="REVERSIBILITY">Reversibility check</option>
            <option value="FREEFORM">Freeform journal</option>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="reviewInDays">Review in (days)</Label>
          <Input id="reviewInDays" name="reviewInDays" type="number" min={1} max={365} defaultValue={14} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="stakes">Stakes</Label>
          <Input id="stakes" name="stakes" placeholder="High / medium / low" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="confidence">Confidence (1-10)</Label>
          <Input id="confidence" name="confidence" type="number" min={1} max={10} />
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="tags">Tags (comma-separated)</Label>
          <Input id="tags" name="tags" placeholder="hiring, product, q2" />
        </div>
      </div>

      {(showIce || showProsCons) && (
        <div className="space-y-4 rounded-xl border border-slate-200 p-4">
          <h3 className="font-medium text-slate-900">Options</h3>
          {options.map((option, index) => (
            <div key={index} className="grid gap-3 rounded-lg bg-slate-50 p-4 md:grid-cols-2">
              <div className="space-y-2 md:col-span-2">
                <Label>Option {index + 1}</Label>
                <Input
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
                    <Label>Impact (1-10)</Label>
                    <Input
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
                    <Label>Confidence (1-10)</Label>
                    <Input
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
                    <Label>Ease (1-10)</Label>
                    <Input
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
                    <Label>Pros</Label>
                    <Textarea
                      value={option.pros}
                      onChange={(e) => {
                        const next = [...options];
                        next[index] = { ...next[index], pros: e.target.value };
                        setOptions(next);
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Cons</Label>
                    <Textarea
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
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setOptions([...options, emptyOption()])}
          >
            Add option
          </Button>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="chosenOption">Chosen path (optional now)</Label>
          <Input id="chosenOption" name="chosenOption" placeholder="What you decided, if already known" />
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="rationale">Rationale</Label>
          <Textarea id="rationale" name="rationale" placeholder="Why this call, what you are optimizing for" />
        </div>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <Button type="submit" disabled={pending}>
        {pending ? "Saving..." : "Save decision"}
      </Button>
    </form>
  );
}
