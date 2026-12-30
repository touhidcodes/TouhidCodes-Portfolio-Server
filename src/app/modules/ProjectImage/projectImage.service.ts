import type { z } from "zod";
import { prisma } from "../../lib/prisma";
import { projectImageBody } from "./projectImage.validation";

type Payload = z.output<typeof projectImageBody>;
export const projectImageServices = {
  list: () => prisma.projectImage.findMany({ orderBy: { createdAt: "desc" } }),
  get: (id: string) => prisma.projectImage.findFirst({ where: { id } }),
  create: (data: Payload) => prisma.projectImage.create({ data }),
  update: (id: string, data: Partial<Payload>) => prisma.projectImage.update({ where: { id }, data }),
  remove: (id: string) => prisma.projectImage.delete({ where: { id } }),
};
