import Link from "next/link";
import { Button } from "@/components/ui/button";
import { NeuralChrome } from "@/components/layout/neural-chrome";

export default function NotFound() {
  return (
    <NeuralChrome>
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
        <p className="font-mono-data text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">404</p>
        <h1 className="font-display mt-4 text-2xl font-bold text-white">Page not found</h1>
        <p className="mt-3 text-stone-400">
          That page does not exist, or the decision you are looking for is not yours.
        </p>
        <div className="mt-8 flex gap-3">
          <Link href="/dashboard">
            <Button>Dashboard</Button>
          </Link>
          <Link href="/">
            <Button variant="outline">Home</Button>
          </Link>
        </div>
      </div>
    </NeuralChrome>
  );
}
