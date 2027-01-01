import { z } from "zod";

const createProjectCategorySchema = z.object({
  body: z.object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
    name: z
      .string({
        required_error: "Category name is required",
      })
      .min(1, "Category name cannot be empty"),
  }),
});

export const projectCategoryValidationSchemas = {
  createProjectCategorySchema,
};
