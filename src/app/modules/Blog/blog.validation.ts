import { objectId } from "../../utils/resourceRoutes";
import { z } from "zod";

const createBlogSchema = z.object({
  body: z.object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
    title: z.string().min(1, "Title is required"),
    thumbnail: z.string().url().optional(),
    subtitle: z.string().trim().min(1).optional(),
    excerpt: z.string().trim().min(1).optional(),
    tags: z.array(z.string().trim().min(1)).optional(),
    featured: z.boolean().optional(),
    content: z.string().min(1, "Content is required"),
    categoryId: objectId,
  }),
});

const updateBlogSchema = z.object({
  body: z.object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
    title: z.string().optional(),
    thumbnail: z.string().url().optional(),
    subtitle: z.string().trim().min(1).optional(),
    excerpt: z.string().trim().min(1).optional(),
    tags: z.array(z.string().trim().min(1)).optional(),
    featured: z.boolean().optional(),
    content: z.string().optional(),
    categoryId: objectId.optional(),
    published: z.boolean().optional(),
  }),
});

export const blogValidationSchemas = {
  createBlogSchema,
  updateBlogSchema,
};
