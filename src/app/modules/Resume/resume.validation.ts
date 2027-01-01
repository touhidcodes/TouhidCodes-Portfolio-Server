import { z } from "zod";

const createOrUpdateResumeSchema = z.object({
  body: z.object({
    url: z
      .string({
        required_error: "Resume url is required",
      })
      .url().trim(),
    title: z.string().trim().min(1).optional(),
    version: z.string().trim().min(1).optional(),
  }),
});

export const resumeValidationSchemas = {
  createOrUpdateResumeSchema,
};
