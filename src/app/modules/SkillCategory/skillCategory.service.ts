import { slugify } from "../../utils/slugGenerator";
import { SkillCategory } from "../../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createSkillCategory = async (categoryData: SkillCategory) => {
  const result = await prisma.skillCategory.create({
    data: { ...categoryData, slug: categoryData.slug || slugify(categoryData.name) },
  });
  return result;
};

const getSkillCategories = async () => {
  const result = await prisma.skillCategory.findMany();
  return result;
};

const deleteSkillCategory = async (categoryId: string) => {
  await prisma.$transaction(async (transaction) => {
    await transaction.skill.deleteMany({
      where: {
        categoryId: categoryId,
      },
    });

    await transaction.skillCategory.delete({
      where: {
        id: categoryId,
      },
    });
  });
};

export const skillCategoryServices = {
  createSkillCategory,
  getSkillCategories,
  deleteSkillCategory,
};
