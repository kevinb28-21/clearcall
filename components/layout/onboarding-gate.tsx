"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

export function OnboardingGate({
  onboardingDone,
  children,
}: {
  onboardingDone: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!onboardingDone && pathname !== "/onboarding") {
      router.replace("/onboarding");
    }
    if (onboardingDone && pathname === "/onboarding") {
      router.replace("/dashboard");
    }
  }, [onboardingDone, pathname, router]);

  return <>{children}</>;
}
