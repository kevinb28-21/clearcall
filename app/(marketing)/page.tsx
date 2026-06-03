import Link from "next/link";
import { HeroSection } from "@/components/marketing/hero-section";
import { MotivationalRotator } from "@/components/visual/motivational-rotator";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div>
      <HeroSection />

      <section className="border-y border-stone-800/60 bg-stone-900/40 px-4 py-20 backdrop-blur-sm">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono-data text-xs uppercase tracking-[0.25em] text-stone-500">From the archive</p>
          <div className="mt-8">
            <MotivationalRotator />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
          Unreviewed decisions are synapses that never strengthen.
        </h2>
        <p className="mt-4 text-stone-400">Free for your first 10 active decisions. No card required.</p>
        <Link href="/signup" className="mt-8 inline-block">
          <Button size="lg">Log your first decision</Button>
        </Link>
      </section>
    </div>
  );
}
