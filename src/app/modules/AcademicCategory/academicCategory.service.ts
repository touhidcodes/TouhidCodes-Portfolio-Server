import type { z } from "zod";
import { prisma } from "../../lib/prisma";
import { academicCategoryBody } from "./academicCategory.validation";

type Payload = z.output<typeof academicCategoryBody>;
export const academicCategoryServices = {
  list: () => prisma.academicCategory.findMany({ orderBy: { name: "asc" } }),
  get: (id: string) => prisma.academicCategory.findFirst({ where: { id } }),
  create: (data: Payload) => prisma.academicCategory.create({ data }),
  update: (id: string, data: Partial<Payload>) => prisma.academicCategory.update({ where: { id }, data }),
  remove: (id: string) => prisma.academicCategory.delete({ where: { id } }),
};
