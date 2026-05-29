import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const tiers = [
  {
    name: "Free",
    price: "$0",
    description: "For solo founders testing decision hygiene.",
    features: ["10 active decisions", "ICE + pros/cons frameworks", "14-day outcome reviews", "Decision search"],
    cta: "Start free",
    href: "/signup",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "/mo",
    description: "For founders and operators with weekly high-stakes calls.",
    features: [
      "Unlimited decisions",
      "Custom review schedules",
      "Team sharing (V2)",
      "Export + analytics",
      "Priority support",
    ],
    cta: "Start Pro trial",
    href: "/signup?plan=pro",
    highlighted: true,
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-slate-900">Simple pricing for clearer calls</h1>
        <p className="mt-4 text-lg text-slate-600">Start free. Upgrade when decision volume outgrows the journal.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {tiers.map((tier) => (
          <Card key={tier.name} className={tier.highlighted ? "border-emerald-500 shadow-md" : ""}>
            <CardHeader>
              <CardTitle>{tier.name}</CardTitle>
              <p className="text-3xl font-bold text-slate-900">
                {tier.price}
                {tier.period && <span className="text-base font-normal text-slate-500">{tier.period}</span>}
              </p>
              <p className="text-slate-600">{tier.description}</p>
            </CardHeader>
            <CardContent>
              <ul className="mb-6 space-y-2">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href={tier.href}>
                <Button className="w-full" variant={tier.highlighted ? "default" : "outline"}>
                  {tier.cta}
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-slate-500">
        Stripe billing scaffold is documented in MISSING_ITEMS.md — checkout is not wired in MVP.
      </p>
    </div>
  );
}
