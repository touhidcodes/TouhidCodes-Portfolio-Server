import { z } from "zod";

import { objectId } from "../../utils/resourceRoutes";

export const experienceBulletPointBody = z.object({
  content: z.string().trim().min(1),
  sortOrder: z.number().int().nonnegative().optional(),
  experienceId: objectId,
});
