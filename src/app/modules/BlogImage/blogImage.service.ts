import type { z } from "zod";
import { prisma } from "../../lib/prisma";
import { blogImageBody } from "./blogImage.validation";

type Payload = z.output<typeof blogImageBody>;
export const blogImageServices = {
  list: () => prisma.blogImage.findMany({ orderBy: { createdAt: "desc" } }),
  get: (id: string) => prisma.blogImage.findFirst({ where: { id } }),
  create: (data: Payload) => prisma.blogImage.create({ data }),
  update: (id: string, data: Partial<Payload>) => prisma.blogImage.update({ where: { id }, data }),
  remove: (id: string) => prisma.blogImage.delete({ where: { id } }),
};
