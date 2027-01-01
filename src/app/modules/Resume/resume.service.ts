import type { z } from "zod";
import { resumeValidationSchemas } from "./resume.validation";
import { prisma } from "../../lib/prisma";

const createOrUpdateResume = async (resumeData: z.output<typeof resumeValidationSchemas.createOrUpdateResumeSchema>["body"]) => {
  await prisma.resume.deleteMany({});

  const result = await prisma.resume.create({
    data: resumeData,
  });

  return result;
};

const getResumeUrl = async () => {
  const resume = await prisma.resume.findFirst({
    orderBy: {
      createdAt: "desc",
    },
  });

  return resume ? resume : null;
};

export const resumeServices = { createOrUpdateResume, getResumeUrl };
