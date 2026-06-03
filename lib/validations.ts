import { z } from "zod";

export const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(120),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
});

export const signInSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export const decisionOptionSchema = z.object({
  label: z.string().min(1, "Option label is required"),
  description: z.string().optional(),
  impact: z.coerce.number().min(1).max(10).optional(),
  confidence: z.coerce.number().min(1).max(10).optional(),
  ease: z.coerce.number().min(1).max(10).optional(),
  pros: z.string().optional(),
  cons: z.string().optional(),
});

const boundedText = (max: number) => z.string().max(max);

export const createDecisionSchema = z.object({
  title: boundedText(200).min(3, "Title must be at least 3 characters"),
  context: boundedText(8000).min(10, "Add enough context to revisit this later"),
  framework: z.enum(["ICE", "PROS_CONS", "REVERSIBILITY", "FREEFORM"]),
  chosenOption: boundedText(500).optional(),
  rationale: boundedText(4000).optional(),
  confidence: z.coerce.number().min(1).max(10).optional(),
  stakes: boundedText(200).optional(),
  tags: boundedText(500).optional(),
  reviewInDays: z.coerce.number().min(1).max(365).default(14),
  options: z.array(decisionOptionSchema).max(8).optional(),
});

export const updateDecisionSchema = createDecisionSchema;

export const settingsSchema = z.object({
  name: boundedText(120).min(2, "Name must be at least 2 characters"),
  jobTitle: boundedText(120).optional(),
  defaultReviewDays: z.coerce.number().min(1).max(365),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required").max(128),
  newPassword: z.string().min(8, "New password must be at least 8 characters").max(128),
});

export const searchQuerySchema = z.string().max(100).optional();

export const outcomeSchema = z.object({
  outcomeRating: z.enum(["GREAT", "OK", "REGRET", "TOO_EARLY"]),
  outcomeNotes: z.string().min(5, "Add a short reflection").max(4000),
});

export type CreateDecisionInput = z.infer<typeof createDecisionSchema>;
export type OutcomeInput = z.infer<typeof outcomeSchema>;
