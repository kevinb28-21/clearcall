"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { NeuralChrome } from "@/components/layout/neural-chrome";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <NeuralChrome>
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
        <h1 className="font-display text-2xl font-bold text-white">Something went wrong</h1>
        <p className="mt-3 text-stone-400">
          An unexpected error occurred. You can try again, or head back to your dashboard.
        </p>
        {error.digest && <p className="mt-2 font-mono-data text-xs text-stone-500">Reference: {error.digest}</p>}
        <div className="mt-6 flex gap-3">
          <Button onClick={reset}>Try again</Button>
          <Link href="/dashboard">
            <Button variant="outline">Go to dashboard</Button>
          </Link>
        </div>
      </div>
    </NeuralChrome>
  );
}
