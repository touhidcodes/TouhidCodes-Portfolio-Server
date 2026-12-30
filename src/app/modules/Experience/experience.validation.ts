import { z } from "zod";
import { LocationType, WorkMode } from "../../../../generated/prisma/enums";


export const experienceBody = z.object({
  company: z.string().trim().min(1),
  companySlug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  position: z.string().trim().min(1),
  positionSlug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  location: z.string().trim().min(1),
  locationType: z.nativeEnum(LocationType).optional(),
  workMode: z.nativeEnum(WorkMode).optional(),
  startDate: z.string().datetime({ offset: true }).transform((value) => new Date(value)),
  endDate: z.string().datetime({ offset: true }).transform((value) => new Date(value)).optional(),
  isCurrent: z.boolean().optional(),
  description: z.string().trim().min(1).optional(),
  skills: z.array(z.string().trim().min(1)).optional(),
  achievements: z.array(z.string().trim().min(1)).optional(),
  responsibilities: z.array(z.string().trim().min(1)).optional(),
  tags: z.array(z.string().trim().min(1)).optional(),
  website: z.string().url().optional(),
  industry: z.string().trim().min(1).optional(),
  companySize: z.string().trim().min(1).optional(),
  logo: z.string().url().optional(),
  isVerified: z.boolean().optional(),
  isPublished: z.boolean().optional(),
});
