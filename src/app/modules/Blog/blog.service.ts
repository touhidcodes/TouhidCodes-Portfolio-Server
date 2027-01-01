import type { z } from "zod";
import { blogValidationSchemas } from "./blog.validation";
import { slugify } from "../../utils/slugGenerator";
import { Blog } from "../../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const getBlogs = async () => {
  const result = await prisma.blog.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    include: {
      category: true,
    },
  });

  return {
    data: result,
  };
};

const getBlogById = async (blogId: string): Promise<Blog | null> => {
  const result = await prisma.blog.findUnique({
    where: {
      id: blogId,
      published: true,
    },
    include: {
      category: true,
    },
  });

  return result;
};

const createBlog = async (blogData: z.output<typeof blogValidationSchemas.createBlogSchema>["body"]) => {
  const { categoryId, ...data } = blogData;
  const slug = data.slug || slugify(data.title) || "post";
  const result = await prisma.blog.create({
    data: {
      ...data, slug,
      category: { connect: { id: categoryId } },
    },
  });
  return result;
};

const updateBlog = async (blogId: string, blogData: z.output<typeof blogValidationSchemas.updateBlogSchema>["body"]) => {
  const { categoryId, ...data } = blogData;
  const result = await prisma.blog.update({
    where: {
      id: blogId,
    },
    data: {
      ...data,
      category: categoryId ? { connect: { id: categoryId } } : undefined,
    },
  });
  return result;
};

const deleteBlog = async (blogId: string) => {
  const result = await prisma.blog.delete({
    where: {
      id: blogId,
    },
  });
  return result;
};

export const blogServices = {
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
};
