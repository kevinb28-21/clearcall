import Link from "next/link";
import { ArrowRight, CheckCircle2, GitCompare, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-4 py-20 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-emerald-700">For founders who decide daily</p>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
          Make the call. Review the outcome. Stop repeating mistakes.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
          ClearCall is a decision journal with ICE scoring, pros/cons, and scheduled outcome reviews — built for operators who cannot afford fuzzy thinking.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/signup">
            <Button size="lg">
              Start free <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/pricing">
            <Button size="lg" variant="outline">
              View pricing
            </Button>
          </Link>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-3">
          {[
            {
              icon: GitCompare,
              title: "Structured frameworks",
              copy: "Score options with ICE, compare pros/cons, or run a reversibility check before you commit.",
            },
            {
              icon: Timer,
              title: "Outcome reviews",
              copy: "Schedule a revisit in 14 days (or custom). ClearCall prompts you to record what actually happened.",
            },
            {
              icon: CheckCircle2,
              title: "Decision memory",
              copy: "Search past calls, spot patterns, and build judgment you can trust under pressure.",
            },
          ].map(({ icon: Icon, title, copy }) => (
            <Card key={title}>
              <CardHeader>
                <Icon className="mb-2 h-8 w-8 text-emerald-600" />
                <CardTitle>{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">{copy}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Your next regret is probably a decision you never reviewed.</h2>
        <p className="mt-4 text-slate-600">Free for your first 10 active decisions. No credit card required.</p>
        <Link href="/signup" className="mt-6 inline-block">
          <Button>Create your first decision</Button>
        </Link>
      </section>
    </div>
  );
}
