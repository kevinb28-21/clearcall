"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export function OnboardingForm({
  defaultJobTitle,
  defaultReviewDays,
  submitAction,
}: {
  defaultJobTitle: string;
  defaultReviewDays: number;
  submitAction: (formData: FormData) => Promise<{ error?: string } | void>;
}) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setError(null);
    const result = await submitAction(formData);
    if (result?.error) {
      setError(result.error);
      setPending(false);
    }
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="jobTitle">Role / title</Label>
        <Input id="jobTitle" name="jobTitle" defaultValue={defaultJobTitle} placeholder="Founder, VP Product…" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="defaultReviewDays">Default review in (days)</Label>
        <Input
          id="defaultReviewDays"
          name="defaultReviewDays"
          type="number"
          min={1}
          max={365}
          defaultValue={defaultReviewDays}
        />
      </div>
      {error && <p className="text-sm text-rose-300">{error}</p>}
      <Button type="submit" className="w-full" size="lg" disabled={pending}>
        {pending ? "Saving…" : "Enter workspace"}
      </Button>
    </form>
  );
}
