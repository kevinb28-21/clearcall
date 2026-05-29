"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { track } from "@/lib/analytics";
import { computeReviewDate } from "@/lib/decisions";
import { createDecisionSchema, outcomeSchema, signUpSchema } from "@/lib/validations";
import { parseTags } from "@/lib/utils";

export async function registerUser(formData: FormData) {
  const parsed = signUpSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const email = parsed.data.email.toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { error: "An account with this email already exists" };
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 12);
  await prisma.user.create({
    data: {
      name: parsed.data.name,
      email,
      passwordHash,
    },
  });

  track("signup_completed", { email });
  redirect("/login?registered=1");
}

export async function createDecisionAction(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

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

  const decision = await prisma.decision.create({
    data: {
      userId: session.user.id,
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

  track("decision_created", { framework: data.framework, decisionId: decision.id });
  redirect(`/decisions/${decision.id}`);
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

  const decision = await prisma.decision.findFirst({
    where: { id: decisionId, userId: session.user.id },
  });
  if (!decision) redirect("/decisions");

  await prisma.decision.update({
    where: { id: decisionId },
    data: {
      outcomeRating: parsed.data.outcomeRating,
      outcomeNotes: parsed.data.outcomeNotes,
      outcomeRecordedAt: new Date(),
      status: "COMPLETED",
    },
  });

  track("outcome_recorded", { decisionId, rating: parsed.data.outcomeRating });
  redirect(`/decisions/${decisionId}?reviewed=1`);
}

export async function archiveDecisionAction(decisionId: string) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  await prisma.decision.updateMany({
    where: { id: decisionId, userId: session.user.id },
    data: { status: "ARCHIVED" },
  });

  redirect("/decisions");
}
