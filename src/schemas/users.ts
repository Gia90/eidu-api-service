import z from "zod";
import { courseIdParamsSchema } from "./courses";

// Schemas for Users
export const userRegistrationBodySchema = z.object({
  email: z.email("required and must be valid."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password too long")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      "Password must contain uppercase, lowercase, number, and special character",
    ),
});

export const userLoginBodySchema = z.object({
  email: z.email("required and must be valid."),
  password: z.string().min(1, "required").max(128, "Password too long"),
});

export const userProgressParamsSchema = z.object({
  id: z.coerce.number("must be a number").int().positive(),
});

export const userProgressQuerySchema = z.object({
  courseIds: z
    .string()
    .transform((val) => val.split(",").map((id) => id.trim()))
    .pipe(z.array(z.string().regex(/^\d+$/).transform(Number)))
    .refine((ids) => ids.length > 0 && ids.every((id) => id > 0), {
      message: "courseIds must be a comma-separated list of positive integers",
    })
    .optional(),
});
