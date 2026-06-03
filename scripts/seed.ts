#!/usr/bin/env tsx
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const email = "demo@clearcall.app";
  const passwordHash = await bcrypt.hash("demo12345", 12);

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      onboardingDone: true,
      jobTitle: "CEO",
      defaultReviewDays: 14,
    },
    create: {
      email,
      name: "Demo Founder",
      passwordHash,
      plan: "free",
      onboardingDone: true,
      jobTitle: "CEO",
      defaultReviewDays: 14,
    },
  });

  await prisma.decision.deleteMany({ where: { userId: user.id } });

  const reviewPast = new Date();
  reviewPast.setDate(reviewPast.getDate() - 2);

  await prisma.decision.create({
    data: {
      userId: user.id,
      title: "Hire senior engineer vs agency sprint",
      context:
        "We need shipping velocity for Q2 launch. Budget allows one senior hire or a 6-week agency sprint. Risk: agency knowledge does not stay in-house.",
      framework: "ICE",
      status: "REVIEW_DUE",
      chosenOption: "Senior engineer hire",
      rationale: "Long-term velocity and ownership outweigh short-term agency speed.",
      confidence: 7,
      stakes: "High",
      tags: "hiring,product",
      reviewAt: reviewPast,
      options: {
        create: [
          { label: "Senior engineer", impact: 9, confidence: 7, ease: 4, sortOrder: 0 },
          { label: "Agency sprint", impact: 7, confidence: 8, ease: 9, sortOrder: 1 },
        ],
      },
    },
  });

  const reviewFuture = new Date();
  reviewFuture.setDate(reviewFuture.getDate() + 21);

  await prisma.decision.create({
    data: {
      userId: user.id,
      title: "Raise prices 20% for new customers",
      context: "CAC is stable but support load is rising. Need to test willingness to pay without churning existing base.",
      framework: "PROS_CONS",
      status: "ACTIVE",
      chosenOption: "Raise for new signups only",
      rationale: "Protect existing customers; test price elasticity on inbound.",
      confidence: 6,
      tags: "pricing,growth",
      reviewAt: reviewFuture,
      options: {
        create: [
          {
            label: "Raise new-customer price",
            pros: "Higher ARPU, filters low-intent leads",
            cons: "May slow top-of-funnel conversion",
            sortOrder: 0,
          },
          {
            label: "Keep current pricing",
            pros: "Maximize growth rate",
            cons: "Support cost per dollar revenue stays high",
            sortOrder: 1,
          },
        ],
      },
    },
  });

  console.log("Seed complete.");
  console.log("Demo login: demo@clearcall.app / demo12345");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
