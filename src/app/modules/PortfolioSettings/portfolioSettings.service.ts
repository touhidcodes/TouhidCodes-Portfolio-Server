import type { z } from "zod";
import { prisma } from "../../lib/prisma";
import { portfolioSettingsBody } from "./portfolioSettings.validation";

type Payload = z.output<typeof portfolioSettingsBody>;
export const portfolioSettingsServices = {
  list: () => prisma.portfolioSettings.findMany({ orderBy: { key: "asc" } }),
  get: (id: string) => prisma.portfolioSettings.findFirst({ where: { id } }),
  create: (data: Payload) => prisma.portfolioSettings.create({ data }),
  update: (id: string, data: Partial<Payload>) => prisma.portfolioSettings.update({ where: { id }, data }),
  remove: (id: string) => prisma.portfolioSettings.delete({ where: { id } }),
};
