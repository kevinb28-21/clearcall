import { z } from "zod";

export const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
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

export const createDecisionSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  context: z.string().min(10, "Add enough context to revisit this later"),
  framework: z.enum(["ICE", "PROS_CONS", "REVERSIBILITY", "FREEFORM"]),
  chosenOption: z.string().optional(),
  rationale: z.string().optional(),
  confidence: z.coerce.number().min(1).max(10).optional(),
  stakes: z.string().optional(),
  tags: z.string().optional(),
  reviewInDays: z.coerce.number().min(1).max(365).default(14),
  options: z.array(decisionOptionSchema).max(8).optional(),
});

export const outcomeSchema = z.object({
  outcomeRating: z.enum(["GREAT", "OK", "REGRET", "TOO_EARLY"]),
  outcomeNotes: z.string().min(5, "Add a short reflection"),
});

export type CreateDecisionInput = z.infer<typeof createDecisionSchema>;
export type OutcomeInput = z.infer<typeof outcomeSchema>;
