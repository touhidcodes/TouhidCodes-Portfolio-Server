import { z } from "zod";



export const academicCategoryBody = z.object({
  name: z.string().trim().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().trim().min(1).optional(),
  icon: z.string().trim().min(1).optional(),
});
