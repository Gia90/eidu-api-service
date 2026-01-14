import z from "zod";

// Schemas for User progress
const userProgressSchema = z.object({
  user_id: z.number().int().positive(),
  course_id: z.number().int().positive(),
  score: z
    .number()
    .min(0, "Score cannot be negative")
    .max(100, "Score cannot exceed 100"),
  completed_at: z.iso.datetime("must be a valid ISO datetime"),
});

export const userProgressBodySchema = z.array(userProgressSchema);
