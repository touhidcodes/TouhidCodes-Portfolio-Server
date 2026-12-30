import { z } from "zod";

import { objectId } from "../../utils/resourceRoutes";

export const projectImageBody = z.object({
  url: z.string().url(),
  alt: z.string().trim().min(1).optional(),
  isPrimary: z.boolean().optional(),
  sortOrder: z.number().int().nonnegative().optional(),
  projectId: objectId,
});
