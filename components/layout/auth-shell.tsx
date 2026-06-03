import Link from "next/link";
import { Brain } from "lucide-react";
import { brand } from "@/lib/copy";
import { NeuralBrainScene } from "@/components/visual/scene-loader";
import { MotivationalRotator } from "@/components/visual/motivational-rotator";
import { NeuralCanvasBackground } from "@/components/visual/neural-canvas-background";

export function AuthShell({
  children,
  eyebrow,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="bg-neural relative min-h-screen">
      <NeuralCanvasBackground />
      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">
        <div className="relative hidden flex-col justify-between overflow-hidden border-r border-stone-800/60 p-10 lg:flex xl:p-14">
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-stone-800/60 ring-1 ring-stone-600/50">
                <Brain className="h-4 w-4 text-amber-200/90" />
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-white">{brand.name}</span>
            </Link>
            <p className="mt-1 font-mono-data text-[10px] uppercase tracking-[0.25em] text-stone-500">
              {brand.descriptor}
            </p>
          </div>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-95">
            <NeuralBrainScene className="h-[440px] w-full max-w-lg animate-neural-drift" />
          </div>

          <div className="relative z-10 mt-auto space-y-8">
            <MotivationalRotator />
            <div className="flex flex-wrap gap-3 font-mono-data text-[10px] uppercase tracking-wider text-stone-500">
              <span className="rounded-full border border-stone-700/50 bg-stone-900/50 px-3 py-1">ICE scoring</span>
              <span className="rounded-full border border-stone-700/50 bg-stone-900/50 px-3 py-1">Outcome reviews</span>
              <span className="rounded-full border border-stone-700/50 bg-stone-900/50 px-3 py-1">Decision memory</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center px-4 py-12 sm:px-8 lg:px-12 xl:px-16">
          <div className="mb-8 lg:hidden">
            <Link href="/" className="inline-flex items-center gap-2">
              <Brain className="h-5 w-5 text-amber-200/90" />
              <span className="font-display text-2xl font-bold text-white">{brand.name}</span>
            </Link>
          </div>
          <div className="mb-8">
            <p className="font-mono-data text-xs uppercase tracking-[0.2em] text-stone-500">{eyebrow}</p>
            <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-400">{subtitle}</p>
          </div>
          <div className="glass-panel-strong glow-ring rounded-2xl p-6 sm:p-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
