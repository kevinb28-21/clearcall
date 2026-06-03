"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label, Select, Textarea } from "@/components/ui/input";
import { recordOutcomeAction } from "@/lib/actions";

export function OutcomeForm({ decisionId }: { decisionId: string }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setError(null);
    const result = await recordOutcomeAction(decisionId, formData);
    if (result?.error) {
      setError(result.error);
      setPending(false);
    }
  }

  return (
    <form
      action={handleSubmit}
      className="space-y-4 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6"
    >
      <h2 className="font-display text-lg font-semibold text-amber-100">Record outcome</h2>
      <p className="text-sm text-stone-400">Close the loop. What happened after you made this call?</p>
      <div className="space-y-2">
        <Label htmlFor="outcomeRating">How did it go?</Label>
        <Select id="outcomeRating" name="outcomeRating" required defaultValue="OK">
          <option value="GREAT">Great — would decide the same way</option>
          <option value="OK">OK — mixed but acceptable</option>
          <option value="REGRET">Regret — would change the call</option>
          <option value="TOO_EARLY">Too early to tell</option>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="outcomeNotes">Reflection</Label>
        <Textarea
          id="outcomeNotes"
          name="outcomeNotes"
          placeholder="What surprised you? What signal would have helped?"
          required
        />
      </div>
      {error && <p className="text-sm text-rose-300">{error}</p>}
      <Button type="submit" disabled={pending}>
        {pending ? "Saving..." : "Save outcome"}
      </Button>
    </form>
  );
}
