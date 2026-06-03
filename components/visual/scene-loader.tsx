"use client";

import dynamic from "next/dynamic";

export const NeuralBrainScene = dynamic(
  () => import("./neural-brain-scene").then((m) => m.NeuralBrainScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="relative h-36 w-36">
          <div className="absolute inset-0 animate-pulse rounded-full bg-stone-700/30 ring-1 ring-stone-500/40" />
          <div
            className="absolute inset-4 animate-pulse rounded-full bg-stone-800/40 ring-1 ring-amber-900/30"
            style={{ animationDelay: "0.3s" }}
          />
        </div>
      </div>
    ),
  },
);

/** @deprecated Use NeuralBrainScene */
export const CommandCoreScene = NeuralBrainScene;
