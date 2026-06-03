import { authPrompts } from "@/lib/copy";
import { AuthShell } from "@/components/layout/auth-shell";
import { SignupForm } from "@/components/auth/signup-form";

export default function SignupPage() {
  const { eyebrow, title, subtitle } = authPrompts.signup;

  return (
    <AuthShell eyebrow={eyebrow} title={title} subtitle={subtitle}>
      <SignupForm />
    </AuthShell>
  );
}
