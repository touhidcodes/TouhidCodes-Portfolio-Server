import type { z } from "zod";
import { prisma } from "../../lib/prisma";
import { experienceBulletPointBody } from "./experienceBulletPoint.validation";

type Payload = z.output<typeof experienceBulletPointBody>;
export const experienceBulletPointServices = {
  list: () => prisma.experienceBulletPoint.findMany({ orderBy: { createdAt: "desc" } }),
  get: (id: string) => prisma.experienceBulletPoint.findFirst({ where: { id } }),
  create: (data: Payload) => prisma.experienceBulletPoint.create({ data }),
  update: (id: string, data: Partial<Payload>) => prisma.experienceBulletPoint.update({ where: { id }, data }),
  remove: (id: string) => prisma.experienceBulletPoint.delete({ where: { id } }),
};
