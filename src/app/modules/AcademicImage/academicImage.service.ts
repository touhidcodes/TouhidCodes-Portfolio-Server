import type { z } from "zod";
import { prisma } from "../../lib/prisma";
import { academicImageBody } from "./academicImage.validation";

type Payload = z.output<typeof academicImageBody>;
export const academicImageServices = {
  list: () => prisma.academicImage.findMany({ orderBy: { createdAt: "desc" } }),
  get: (id: string) => prisma.academicImage.findFirst({ where: { id } }),
  create: (data: Payload) => prisma.academicImage.create({ data }),
  update: (id: string, data: Partial<Payload>) => prisma.academicImage.update({ where: { id }, data }),
  remove: (id: string) => prisma.academicImage.delete({ where: { id } }),
};
