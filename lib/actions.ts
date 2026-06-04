"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth, signIn } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { track } from "@/lib/analytics";
import { rateLimit } from "@/lib/rate-limit";
import { computeReviewDate } from "@/lib/decisions";
import {
  changePasswordSchema,
  createDecisionSchema,
  outcomeSchema,
  settingsSchema,
  signUpSchema,
  updateDecisionSchema,
} from "@/lib/validations";
import { buildReversibilityMetadata } from "@/lib/metadata";
import { parseTags } from "@/lib/utils";
import { brainEnabled, brainLogEvidence, brainResearch } from "@/lib/brain";

const FREE_PLAN_ACTIVE_LIMIT = 10;
const GENERIC_ERROR = "Something went wrong. Please try again.";

/** Logs an unexpected error. Replace console with Sentry/structured logging in prod. */
function logError(scope: string, error: unknown) {
  console.error(`[action:${scope}]`, error);
}

/**
 * `redirect()` and NextAuth's `signIn()` work by throwing a control-flow error
 * with a `NEXT_REDIRECT` digest. We must re-throw these instead of swallowing
 * them in a catch block.
 */
function isRedirectError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof (error as { digest?: unknown }).digest === "string" &&
    (error as { digest: string }).digest.startsWith("NEXT_REDIRECT")
  );
}

export async function registerUser(formData: FormData) {
  // Throttle signups per IP to limit automated account creation.
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!rateLimit(`signup:${ip}`, 5, 60_000).ok) {
    return { error: "Too many attempts. Please wait a minute and try again." };
  }

  const parsed = signUpSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const email = parsed.data.email.toLowerCase();
  const password = parsed.data.password;

  try {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return { error: "Unable to create account. Try signing in or use a different email." };
    }

    const passwordHash = await bcrypt.hash(password, 12);
    await prisma.user.create({
      data: {
        name: parsed.data.name,
        email,
        passwordHash,
      },
    });

    track("signup_completed", { email });
  } catch (error) {
    logError("registerUser", error);
    return { error: GENERIC_ERROR };
  }

  // Sign the new user straight in (redirects to the dashboard on success).
  try {
    await signIn("credentials", { email, password, redirectTo: "/dashboard" });
  } catch (error) {
    if (isRedirectError(error)) throw error;
    // If auto sign-in fails for any reason, fall back to the login screen.
    logError("registerUser:signIn", error);
    redirect("/login?registered=1");
  }
}

export async function createDecisionAction(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const userId = session.user.id;

  if (!rateLimit(`decision:${userId}`, 30, 60_000).ok) {
    return { error: "Too many decisions created. Please wait a minute." };
  }

  const optionsRaw = formData.get("options");
  let options: unknown[] = [];
  if (typeof optionsRaw === "string" && optionsRaw.length > 0) {
    try {
      options = JSON.parse(optionsRaw);
    } catch {
      return { error: "Invalid options payload" };
    }
  }

  const parsed = createDecisionSchema.safeParse({
    title: formData.get("title"),
    context: formData.get("context"),
    framework: formData.get("framework"),
    chosenOption: formData.get("chosenOption") || undefined,
    rationale: formData.get("rationale") || undefined,
    confidence: formData.get("confidence") || undefined,
    stakes: formData.get("stakes") || undefined,
    tags: formData.get("tags") || undefined,
    reviewInDays: formData.get("reviewInDays") || 14,
    options,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const data = parsed.data;
  const reviewAt = computeReviewDate(data.reviewInDays);
  const tags = parseTags(data.tags ?? "");

  let decisionId: string;
  try {
    const dbUser = await prisma.user.findUnique({
      where: { id: userId },
      select: { plan: true, defaultReviewDays: true },
    });
    const plan = dbUser?.plan ?? session.user.plan ?? "free";

    if (plan === "free") {
      const activeCount = await prisma.decision.count({
        where: { userId, status: { notIn: ["ARCHIVED", "COMPLETED"] } },
      });
      if (activeCount >= FREE_PLAN_ACTIVE_LIMIT) {
        return {
          error: `Free plan is limited to ${FREE_PLAN_ACTIVE_LIMIT} active decisions. Archive one or upgrade to Pro.`,
        };
      }
    }

    const metadata =
      data.framework === "REVERSIBILITY" ? buildReversibilityMetadata(formData) : "{}";

    const decision = await prisma.decision.create({
      data: {
        userId,
        title: data.title,
        context: data.context,
        framework: data.framework,
        chosenOption: data.chosenOption,
        rationale: data.rationale,
        confidence: data.confidence,
        stakes: data.stakes,
        tags: tags.join(","),
        reviewAt,
        status: "ACTIVE",
        metadata,
        options: data.options?.length
          ? {
              create: data.options.map((option, index) => ({
                label: option.label,
                description: option.description,
                impact: option.impact,
                confidence: option.confidence,
                ease: option.ease,
                pros: option.pros,
                cons: option.cons,
                sortOrder: index,
              })),
            }
          : undefined,
      },
    });
    decisionId = decision.id;
    track("decision_created", { framework: data.framework, decisionId: decision.id });
  } catch (error) {
    logError("createDecisionAction", error);
    return { error: GENERIC_ERROR };
  }

  redirect(`/decisions/${decisionId}`);
}

export async function recordOutcomeAction(decisionId: string, formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const parsed = outcomeSchema.safeParse({
    outcomeRating: formData.get("outcomeRating"),
    outcomeNotes: formData.get("outcomeNotes"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  try {
    // Scope by userId in the update itself so we never touch another user's row.
    const result = await prisma.decision.updateMany({
      where: { id: decisionId, userId: session.user.id },
      data: {
        outcomeRating: parsed.data.outcomeRating,
        outcomeNotes: parsed.data.outcomeNotes,
        outcomeRecordedAt: new Date(),
        status: "COMPLETED",
      },
    });
    if (result.count === 0) {
      return { error: "Decision not found" };
    }
    track("decision_reviewed", { decisionId, rating: parsed.data.outcomeRating });
    track("outcome_recorded", { decisionId, rating: parsed.data.outcomeRating });

    const decision = await prisma.decision.findFirst({
      where: { id: decisionId, userId: session.user.id },
      select: { title: true, framework: true, tags: true, outcomeNotes: true },
    });
    await brainLogEvidence("decision_outcome", {
      decision_id: decisionId,
      rating: parsed.data.outcomeRating,
      outcome_notes: parsed.data.outcomeNotes ?? null,
      title: decision?.title ?? null,
      framework: decision?.framework ?? null,
      tags: decision?.tags ?? null,
      source: "decisions",
      user_id: session.user.id,
    });
  } catch (error) {
    logError("recordOutcomeAction", error);
    return { error: GENERIC_ERROR };
  }

  redirect(`/decisions/${decisionId}?reviewed=1`);
}

/**
 * Decisions function → Brain research layer. Enriches a decision with web
 * research + synthesis. Returns notes for display; never mutates the decision.
 * No-ops gracefully (returns a disabled flag) when the Brain isn't configured.
 */
export async function researchDecisionAction(
  decisionId: string,
): Promise<
  | { enabled: false }
  | { enabled: true; summary: string | null; results: { title: string; url: string; snippet: string }[] }
  | { error: string }
> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  if (!brainEnabled()) return { enabled: false };

  if (!rateLimit(`research:${session.user.id}`, 15, 60_000).ok) {
    return { error: "Too many research requests. Please wait a minute." };
  }

  try {
    const decision = await prisma.decision.findFirst({
      where: { id: decisionId, userId: session.user.id },
      select: { title: true, context: true, tags: true },
    });
    if (!decision) return { error: "Decision not found" };

    const query = [decision.title, decision.context, decision.tags?.replace(/,/g, " ")]
      .filter(Boolean)
      .join(" — ")
      .slice(0, 400);
    const research = await brainResearch(query);
    if (!research) return { error: "The Company Brain is not reachable right now." };

    track("decision_researched", { decisionId });

    return {
      enabled: true,
      summary: research.summary,
      results: research.results.map((r) => ({ title: r.title, url: r.url, snippet: r.snippet })),
    };
  } catch (error) {
    logError("researchDecisionAction", error);
    return { error: GENERIC_ERROR };
  }
}

export async function archiveDecisionAction(decisionId: string): Promise<void> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  try {
    await prisma.decision.updateMany({
      where: { id: decisionId, userId: session.user.id },
      data: { status: "ARCHIVED" },
    });
  } catch (error) {
    // This is wired directly as a <form action>, which must resolve to void.
    // Log and fall through to the redirect so the user still gets feedback.
    logError("archiveDecisionAction", error);
    redirect("/decisions?error=archive");
  }

  redirect("/decisions");
}

async function requireUserId(): Promise<string> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  return session.user.id;
}

export async function updateSettingsAction(formData: FormData) {
  const userId = await requireUserId();
  const parsed = settingsSchema.safeParse({
    name: formData.get("name"),
    jobTitle: formData.get("jobTitle") || undefined,
    defaultReviewDays: formData.get("defaultReviewDays"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }
  try {
    await prisma.user.update({
      where: { id: userId },
      data: {
        name: parsed.data.name,
        jobTitle: parsed.data.jobTitle ?? null,
        defaultReviewDays: parsed.data.defaultReviewDays,
      },
    });
  } catch (error) {
    logError("updateSettingsAction", error);
    return { error: GENERIC_ERROR };
  }
  redirect("/settings?saved=1");
}

export async function changePasswordAction(formData: FormData) {
  const userId = await requireUserId();
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!rateLimit(`password:${userId}:${ip}`, 5, 60_000).ok) {
    return { error: "Too many attempts. Wait a minute and try again." };
  }

  const parsed = changePasswordSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  try {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user?.passwordHash) return { error: "Password change is not available for this account." };
    const valid = await bcrypt.compare(parsed.data.currentPassword, user.passwordHash);
    if (!valid) return { error: "Current password is incorrect." };
    const passwordHash = await bcrypt.hash(parsed.data.newPassword, 12);
    await prisma.user.update({ where: { id: userId }, data: { passwordHash } });
  } catch (error) {
    logError("changePasswordAction", error);
    return { error: GENERIC_ERROR };
  }
  redirect("/settings?password=1");
}

export async function completeOnboardingAction(formData: FormData) {
  const userId = await requireUserId();
  const jobTitle = String(formData.get("jobTitle") ?? "").trim().slice(0, 120);
  const defaultReviewDays = Number(formData.get("defaultReviewDays") ?? 14);
  const days = Number.isFinite(defaultReviewDays) ? Math.min(365, Math.max(1, defaultReviewDays)) : 14;
  try {
    await prisma.user.update({
      where: { id: userId },
      data: { jobTitle: jobTitle || null, defaultReviewDays: days, onboardingDone: true },
    });
  } catch (error) {
    logError("completeOnboardingAction", error);
    return { error: GENERIC_ERROR };
  }
  redirect("/dashboard?welcome=1");
}

export async function updateDecisionAction(decisionId: string, formData: FormData) {
  const userId = await requireUserId();
  if (!rateLimit(`decision-update:${userId}`, 40, 60_000).ok) {
    return { error: "Too many updates. Please wait a minute." };
  }

  const optionsRaw = formData.get("options");
  let options: unknown[] = [];
  if (typeof optionsRaw === "string" && optionsRaw.length > 0) {
    try {
      options = JSON.parse(optionsRaw);
    } catch {
      return { error: "Invalid options payload" };
    }
  }

  const parsed = updateDecisionSchema.safeParse({
    title: formData.get("title"),
    context: formData.get("context"),
    framework: formData.get("framework"),
    chosenOption: formData.get("chosenOption") || undefined,
    rationale: formData.get("rationale") || undefined,
    confidence: formData.get("confidence") || undefined,
    stakes: formData.get("stakes") || undefined,
    tags: formData.get("tags") || undefined,
    reviewInDays: formData.get("reviewInDays") || 14,
    options,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const data = parsed.data;
  const reviewAt = computeReviewDate(data.reviewInDays);
  const tags = parseTags(data.tags ?? "");
  const metadata =
    data.framework === "REVERSIBILITY" ? buildReversibilityMetadata(formData) : "{}";

  try {
    const owned = await prisma.decision.findFirst({
      where: { id: decisionId, userId },
      select: { id: true, outcomeRecordedAt: true },
    });
    if (!owned) return { error: "Decision not found" };
    if (owned.outcomeRecordedAt) {
      return { error: "Completed decisions cannot be edited. Archive and log a new call instead." };
    }

    await prisma.$transaction([
      prisma.decisionOption.deleteMany({ where: { decisionId } }),
      prisma.decision.update({
        where: { id: decisionId },
        data: {
          title: data.title,
          context: data.context,
          framework: data.framework,
          chosenOption: data.chosenOption,
          rationale: data.rationale,
          confidence: data.confidence,
          stakes: data.stakes,
          tags: tags.join(","),
          reviewAt,
          metadata,
          options: data.options?.length
            ? {
                create: data.options.map((option, index) => ({
                  label: option.label,
                  description: option.description,
                  impact: option.impact,
                  confidence: option.confidence,
                  ease: option.ease,
                  pros: option.pros,
                  cons: option.cons,
                  sortOrder: index,
                })),
              }
            : undefined,
        },
      }),
    ]);
  } catch (error) {
    logError("updateDecisionAction", error);
    return { error: GENERIC_ERROR };
  }

  redirect(`/decisions/${decisionId}?updated=1`);
}

export async function unarchiveDecisionAction(decisionId: string): Promise<void> {
  const userId = await requireUserId();
  try {
    await prisma.decision.updateMany({
      where: { id: decisionId, userId, status: "ARCHIVED" },
      data: { status: "ACTIVE" },
    });
  } catch (error) {
    logError("unarchiveDecisionAction", error);
    redirect("/decisions?filter=archived&error=restore");
  }
  redirect(`/decisions/${decisionId}`);
}
