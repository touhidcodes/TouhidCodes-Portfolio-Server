import type { z } from "zod";
import { prisma } from "../../lib/prisma";
import { academicDocumentBody } from "./academicDocument.validation";

type Payload = z.output<typeof academicDocumentBody>;
export const academicDocumentServices = {
  list: () => prisma.academicDocument.findMany({ orderBy: { createdAt: "desc" } }),
  get: (id: string) => prisma.academicDocument.findFirst({ where: { id } }),
  create: (data: Payload) => prisma.academicDocument.create({ data }),
  update: (id: string, data: Partial<Payload>) => prisma.academicDocument.update({ where: { id }, data }),
  remove: (id: string) => prisma.academicDocument.delete({ where: { id } }),
};
