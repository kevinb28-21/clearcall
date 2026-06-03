import { cn } from "@/lib/utils";
import { NeuralCanvasBackground } from "@/components/visual/neural-canvas-background";

export function NeuralChrome({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("bg-neural relative min-h-screen", className)}>
      <NeuralCanvasBackground />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
