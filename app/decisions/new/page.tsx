import { DecisionForm } from "@/components/decisions/decision-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewDecisionPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">New decision</h1>
        <p className="mt-2 text-slate-600">Capture context now. Review the outcome later.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Decision record</CardTitle>
        </CardHeader>
        <CardContent>
          <DecisionForm />
        </CardContent>
      </Card>
    </div>
  );
}
