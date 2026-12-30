import { z } from "zod";

const createSkillSchema = z.object({
  body: z.object({
    name: z
      .string({
        required_error: "Skill name is required",
      })
      .min(1, "Skill name cannot be empty"),
    categoryId: z.string({
      required_error: "Category ID is required",
    }),
    level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED", "EXPERT", "MASTER"], {
      required_error: "Skill level is required",
    }),
    icon: z.string({
      required_error: "Skill level is required",
    }),
  }),
});

const updateSkillSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Skill name cannot be empty").optional(),
    categoryId: z.string().optional(),
    level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED", "EXPERT", "MASTER"]).optional(),
    icon: z.string().min(1, "Icon cannot be empty").optional(),
    description: z.string().min(1, "Description cannot be empty").optional(),
  }),
});

export const skillValidationSchemas = {
  createSkillSchema,
  updateSkillSchema,
};
