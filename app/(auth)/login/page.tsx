import Link from "next/link";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { AuthError } from "next-auth";
import { signIn } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { authPrompts } from "@/lib/copy";
import { safeCallbackPath } from "@/lib/safe-redirect";
import { AuthShell } from "@/components/layout/auth-shell";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ registered?: string; error?: string; callbackUrl?: string }>;
}) {
  const params = await searchParams;
  const callbackUrl = safeCallbackPath(params.callbackUrl, "/dashboard");

  async function login(formData: FormData) {
    "use server";
    const email = String(formData.get("email") ?? "");

    const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    const limit = rateLimit(`login:${ip}:${email.toLowerCase()}`, 5, 60_000);
    if (!limit.ok) {
      redirect(`/login?error=rate&callbackUrl=${encodeURIComponent(callbackUrl)}`);
    }

    try {
      await signIn("credentials", {
        email,
        password: formData.get("password"),
        redirectTo: callbackUrl,
      });
    } catch (error) {
      if (error instanceof AuthError) {
        redirect(`/login?error=credentials&callbackUrl=${encodeURIComponent(callbackUrl)}`);
      }
      throw error;
    }
  }

  const errorMessage =
    params.error === "rate"
      ? "Too many attempts. Wait a minute and try again."
      : params.error === "credentials"
        ? "Invalid email or password."
        : null;

  const { eyebrow, title, subtitle } = authPrompts.login;

  return (
    <AuthShell eyebrow={eyebrow} title={title} subtitle={subtitle}>
      {params.registered && (
        <p className="mb-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-300">
          Command layer initialized. Authenticate to continue.
        </p>
      )}
      {errorMessage && (
        <p className="mb-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-300">{errorMessage}</p>
      )}
      <form action={login} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email">Operator email</Label>
          <Input id="email" name="email" type="email" placeholder="you@company.com" required autoComplete="email" />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Access key</Label>
            <Link href="/forgot-password" className="text-xs text-stone-500 hover:text-stone-300">
              Forgot password?
            </Link>
          </div>
          <Input id="password" name="password" type="password" required autoComplete="current-password" />
        </div>
        <Button type="submit" className="w-full" size="lg">
          Sign in
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-stone-500">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="font-medium text-amber-200/90 hover:text-amber-100">
          Create one
        </Link>
      </p>
    </AuthShell>
  );
}
