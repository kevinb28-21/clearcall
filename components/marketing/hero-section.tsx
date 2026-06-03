"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Brain, GitBranch, Zap } from "lucide-react";
import { brand } from "@/lib/copy";
import { NeuralBrainScene } from "@/components/visual/scene-loader";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pb-24 pt-16 md:pt-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[620px] w-[820px] -translate-x-1/2 opacity-75">
        <NeuralBrainScene className="h-full w-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono-data text-xs uppercase tracking-[0.3em] text-stone-500"
        >
          {brand.descriptor}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display mt-6 text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl lg:text-7xl"
        >
          <span className="text-gradient">Think in networks.</span>
          <br />
          <span className="text-white">Decide with clarity.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-stone-400"
        >
          {brand.subline} Map high-stakes calls like synapses — score options, schedule outcome reviews, and build
          judgment that compounds over time.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="/signup">
            <Button size="lg">
              Get started <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="secondary">
              Sign in
            </Button>
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mx-auto mt-20 grid max-w-5xl gap-4 md:grid-cols-3"
      >
        {[
          {
            icon: Brain,
            label: "Structured thinking",
            copy: "ICE, pros/cons, reversibility — frameworks wired for how operators actually decide.",
          },
          {
            icon: GitBranch,
            label: "Outcome recall",
            copy: "Scheduled reviews pull you back when reality diverges from the call.",
          },
          {
            icon: Zap,
            label: "Compounding memory",
            copy: "Searchable decision history that strengthens with every outcome you log.",
          },
        ].map(({ icon: Icon, label, copy }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 + i * 0.08 }}
            className="glass-panel group rounded-2xl p-6 text-left transition-colors hover:border-stone-600/50"
          >
            <Icon className="mb-3 h-6 w-6 text-amber-200/80 transition-colors group-hover:text-stone-200" />
            <h3 className="font-display font-semibold text-white">{label}</h3>
            <p className="mt-2 text-sm text-stone-500">{copy}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
