import z from "zod";

// Schemas for Courses
export const courseBodySchema = z.object({
  id: z.number().int().positive(),
  version: z.number().int().nonnegative(),
  subject: z.string().min(1),
  title: z.string().min(1),
  downloadUrl: z.string().startsWith("s3://"),
  incrementalDownloadUrl: z.string().startsWith("s3://").optional(),
});

export const coursesBodySchema = z.array(courseBodySchema);

export const courseIdParamsSchema = z.object({
  id: z.coerce.number("must be a number").int().positive(),
});
