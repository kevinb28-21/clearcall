import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { track } from "@/lib/analytics";

const tiers = [
  {
    name: "Operator",
    price: "$0",
    description: "Prove decision hygiene before you scale the team.",
    features: ["10 active decisions", "ICE + pros/cons frameworks", "14-day outcome reviews", "Command dashboard"],
    cta: "Initialize free",
    href: "/signup",
    highlighted: false,
  },
  {
    name: "Command Pro",
    price: "$19",
    period: "/mo",
    description: "For leaders running weekly high-stakes calls.",
    features: [
      "Unlimited decisions",
      "Custom review schedules",
      "Export + analytics (V2)",
      "Team sharing (V2)",
      "Priority support",
    ],
    cta: "Start Pro trial",
    href: "/signup?plan=pro",
    highlighted: true,
  },
];

export default function PricingPage() {
  track("pricing_viewed");
  return (
    <div className="mx-auto max-w-6xl px-4 py-20">
      <div className="mb-14 text-center">
        <p className="font-mono-data text-xs uppercase tracking-[0.25em] text-stone-500">Plans</p>
        <h1 className="font-display mt-4 text-4xl font-bold text-white md:text-5xl">
          Cognition that earns its seat
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-stone-400">
          Start free. Upgrade when decision volume outgrows a single operator journal.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {tiers.map((tier) => (
          <Card
            key={tier.name}
            className={tier.highlighted ? "glow-ring border-amber-900/40 bg-amber-950/20" : ""}
          >
            <CardHeader>
              <CardTitle>{tier.name}</CardTitle>
              <p className="font-mono-data text-4xl font-bold text-white">
                {tier.price}
                {tier.period && <span className="text-base font-normal text-stone-500">{tier.period}</span>}
              </p>
              <p className="text-stone-400">{tier.description}</p>
            </CardHeader>
            <CardContent>
              <ul className="mb-6 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-stone-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-stone-500" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href={tier.href}>
                <Button className="w-full" variant={tier.highlighted ? "default" : "secondary"}>
                  {tier.cta}
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="mt-10 text-center text-sm text-stone-500">
        Stripe checkout documented in MISSING_ITEMS.md — not wired in this MVP build.
      </p>
    </div>
  );
}
