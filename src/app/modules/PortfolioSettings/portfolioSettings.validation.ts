import { z } from "zod";


import type { Prisma } from "../../../../generated/prisma/client";
type Json = Prisma.InputJsonValue | null;
const jsonValue: z.ZodType<Json> = z.lazy(() =>
  z.union([z.string(), z.number().finite(), z.boolean(), z.null(), z.array(jsonValue), z.record(jsonValue)]),
);
const settingsValue = jsonValue.refine((value): value is Prisma.InputJsonValue => value !== null);

export const portfolioSettingsBody = z.object({
  key: z.string().trim().min(1),
  value: settingsValue,
});
