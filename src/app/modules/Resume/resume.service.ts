import type { z } from "zod";
import { resumeValidationSchemas } from "./resume.validation";
import { prisma } from "../../lib/prisma";

const createOrUpdateResume = async (resumeData: z.output<typeof resumeValidationSchemas.createOrUpdateResumeSchema>["body"]) => {
  return prisma.$transaction(async (transaction) => {
    await transaction.resume.updateMany({ where: { isCurrent: true }, data: { isCurrent: false } });
    return transaction.resume.upsert({
      where: { url: resumeData.url },
      create: { ...resumeData, isCurrent: true },
      update: { ...resumeData, isCurrent: true },
    });
  });
};

const getResumeUrl = async () => {
  const resume = await prisma.resume.findFirst({
    where: { isCurrent: true },
    orderBy: {
      createdAt: "desc",
    },
  });

  return resume ? resume : null;
};

export const resumeServices = { createOrUpdateResume, getResumeUrl };
