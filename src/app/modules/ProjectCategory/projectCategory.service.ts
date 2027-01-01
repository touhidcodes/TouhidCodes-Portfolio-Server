import type { z } from "zod";
import { projectCategoryValidationSchemas } from "./projectCateory.validation";
import { slugify } from "../../utils/slugGenerator";
import { prisma } from "../../lib/prisma";

const createProjectCategory = async (categoryData: z.output<typeof projectCategoryValidationSchemas.createProjectCategorySchema>["body"]) => {
  const result = await prisma.projectCategory.create({
    data: { ...categoryData, slug: categoryData.slug || slugify(categoryData.name) },
  });
  return result;
};

const getProjectCategories = async () => {
  const result = await prisma.projectCategory.findMany({
    orderBy: {
      name: "asc",
    },
  });
  return result;
};

const deleteProjectCategory = async (categoryId: string) => {
  const result = await prisma.projectCategory.delete({
    where: {
      id: categoryId,
    },
  });
  return result;
};

export const projectCategoryServices = {
  createProjectCategory,
  getProjectCategories,
  deleteProjectCategory,
};
