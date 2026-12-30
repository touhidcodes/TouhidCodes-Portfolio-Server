import type { z } from "zod";
import { prisma } from "../../lib/prisma";
import { academicBody } from "./academic.validation";

type Payload = z.output<typeof academicBody>;
export const academicServices = {
  list: () => prisma.academic.findMany({ where: { isPublished: true }, orderBy: { createdAt: "desc" }, include: { images: { orderBy: { sortOrder: "asc" } }, documents: true, category: true } }),
  get: (id: string) => prisma.academic.findFirst({ where: { id, isPublished: true }, include: { images: { orderBy: { sortOrder: "asc" } }, documents: true, category: true } }),
  create: (data: Payload) => prisma.academic.create({ data }),
  update: (id: string, data: Partial<Payload>) => prisma.academic.update({ where: { id }, data }),
  remove: (id: string) => prisma.academic.delete({ where: { id } }),
};
