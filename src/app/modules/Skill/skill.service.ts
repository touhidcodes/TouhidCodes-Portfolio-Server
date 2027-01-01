import type { z } from "zod";
import { skillValidationSchemas } from "./skill.validation";
import { slugify } from "../../utils/slugGenerator";
import { TGroupedSkills } from "../../interfaces/common";
import { prisma } from "../../lib/prisma";

const getSkills = async () => {
  const result = await prisma.skill.findMany({
    include: {
      category: true,
    },
    orderBy: {
      name: "asc",
    },
  });

  return result;
};

const getGroupedSkills = async () => {
  const result = await prisma.skill.findMany({
    include: {
      category: true,
    },
    orderBy: [
      {
        category: {
          name: "asc",
        },
      },
      {
        name: "asc",
      },
    ],
  });

  // Group skills by category name
  const groupedSkills: TGroupedSkills = result.reduce((acc, skill) => {
    const categoryName = skill.category.name;
    if (!acc[categoryName]) {
      acc[categoryName] = [];
    }
    acc[categoryName].push(skill);
    return acc;
  }, {} as TGroupedSkills);

  return groupedSkills;
};

const createSkill = async (skillData: z.output<typeof skillValidationSchemas.createSkillSchema>["body"]) => {
  const result = await prisma.skill.create({
    data: { ...skillData, slug: skillData.slug || slugify(skillData.name) },
  });
  return result;
};

const updateSkill = async (skillId: string, skillData: z.output<typeof skillValidationSchemas.updateSkillSchema>["body"]) => {
  const { categoryId, ...data } = skillData;

  const result = await prisma.skill.update({
    where: {
      id: skillId,
    },
    data: {
      ...data,
      category: categoryId ? { connect: { id: categoryId } } : undefined,
    },
  });

  return result;
};

const deleteSkill = async (skillId: string) => {
  const result = await prisma.skill.delete({
    where: {
      id: skillId,
    },
  });
  return result;
};

export const skillServices = {
  getSkills,
  getGroupedSkills,
  createSkill,
  updateSkill,
  deleteSkill,
};
