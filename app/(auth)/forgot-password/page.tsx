import Link from "next/link";
import { AuthShell } from "@/components/layout/auth-shell";
import { Button } from "@/components/ui/button";

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      eyebrow="Account recovery"
      title="Reset your access key"
      subtitle="Password reset email is not wired in this demo. Use the demo account or contact support in production."
    >
      <div className="rounded-xl border border-stone-800/60 bg-stone-900/40 p-4 text-sm text-stone-400">
        <p className="font-medium text-stone-200">Demo credentials</p>
        <p className="mt-2 font-mono-data text-xs text-stone-500">
          demo@clearcall.app · demo12345
        </p>
      </div>
      <Link href="/login" className="mt-6 block">
        <Button variant="secondary" className="w-full">
          Back to sign in
        </Button>
      </Link>
    </AuthShell>
  );
}
