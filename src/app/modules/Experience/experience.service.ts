import type { z } from "zod";
import { prisma } from "../../lib/prisma";
import { experienceBody } from "./experience.validation";

type Payload = z.output<typeof experienceBody>;
export const experienceServices = {
  list: () => prisma.experience.findMany({ where: { isPublished: true }, orderBy: { startDate: "desc" }, include: { bulletPoints: { orderBy: { sortOrder: "asc" } } } }),
  get: (id: string) => prisma.experience.findFirst({ where: { id, isPublished: true }, include: { bulletPoints: { orderBy: { sortOrder: "asc" } } } }),
  create: (data: Payload) => prisma.experience.create({ data }),
  update: (id: string, data: Partial<Payload>) => prisma.experience.update({ where: { id }, data }),
  remove: (id: string) => prisma.experience.delete({ where: { id } }),
};
