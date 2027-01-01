import type { z } from "zod";
import { blogCategoryValidationSchemas } from "./blogCategory.validation";
import { slugify } from "../../utils/slugGenerator";
import { prisma } from "../../lib/prisma";

const createBlogCategory = async (categoryData: z.output<typeof blogCategoryValidationSchemas.createBlogCategorySchema>["body"]) => {
  const result = await prisma.blogCategory.create({
    data: { ...categoryData, slug: categoryData.slug || slugify(categoryData.name) },
  });
  return result;
};

const getBlogCategories = async () => {
  const result = await prisma.blogCategory.findMany({
    orderBy: {
      name: "asc",
    },
  });
  return result;
};

const deleteBlogCategory = async (categoryId: string) => {
  const result = await prisma.blogCategory.delete({
    where: {
      id: categoryId,
    },
  });
  return result;
};

export const blogCategoryServices = {
  createBlogCategory,
  getBlogCategories,
  deleteBlogCategory,
};
