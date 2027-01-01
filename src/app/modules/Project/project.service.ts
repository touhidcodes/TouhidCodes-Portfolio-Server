import { ProjectStatus } from "../../../../generated/prisma/enums";
import type { z } from "zod";
import type { Prisma } from "../../../../generated/prisma/client";
import { createProjectSchema, updateProjectSchema } from "./project.validation";
import { prisma } from "../../lib/prisma";
import { generateUniqueSlug } from "../../utils/slugGenerator";

// GET ALL
const getProjects = async () => {
  return prisma.project.findMany({
    where: { isPublished: true },
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
  });
};

// GET BY ID
const getProjectById = async (id: string) => {
  return prisma.project.findUnique({
    where: { id, isPublished: true },
    include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
  });
};

// GET BY SLUG
const getProjectBySlug = async (slug: string) => {
  return prisma.project.findFirst({
    where: { slug, isPublished: true },
    include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
  });
};

// CREATE (NO NORMALIZATION)
const createProject = async (payload: z.output<typeof createProjectSchema>["body"]) => {
  const { categoryId, title, ...rest } = payload;

  if (!title?.trim()) throw new Error("Title is required");
  if (!payload.description?.trim()) throw new Error("Description is required");
  if (!categoryId) throw new Error("Category ID is required");

  const slug = await generateUniqueSlug(title);

  return prisma.project.create({
    data: {
      title,
      slug,

      shortDescription: rest.summary ?? rest.description ?? "",
      fullDescription: rest.description,

      techStack: rest.techStack ?? [],
      tags: rest.tags ?? [],
      features: rest.keyFeatures ?? [],
      challenges: rest.challenges ?? [],
      images: { create: (rest.gallery ?? []).map((url, sortOrder) => ({ url, sortOrder })) },

      status: rest.status ?? ProjectStatus.COMPLETED,
      repoFrontendUrl: rest.repoFrontendUrl, repoBackendUrl: rest.repoBackendUrl, liveUrl: rest.liveUrl, thumbnail: rest.thumbnail, startDate: rest.startDate, endDate: rest.endDate,
      isFeatured: rest.isFeatured ?? false,
      isPublished: rest.isPublished ?? true,

      category: {
        connect: { id: categoryId },
      },
    },
    include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
  });
};

// UPDATE (ONLY SLUG + DIRECT DATA)
const updateProject = async (id: string, payload: z.output<typeof updateProjectSchema>["body"]) => {
  const existing = await prisma.project.findUnique({
    where: { id },
    select: { title: true },
  });

  if (!existing) throw new Error("Project not found");

  const { categoryId, title, description, summary, keyFeatures, gallery, ...rest } = payload;

  const updateData: Prisma.ProjectUpdateInput = {
    ...rest,
    fullDescription: description,
    shortDescription: summary,
    features: keyFeatures,
    images: gallery ? { deleteMany: {}, create: gallery.map((url, sortOrder) => ({ url, sortOrder })) } : undefined,
  };

  // slug regeneration
  if (title && title !== existing.title) {
    updateData.title = title;
    updateData.slug = await generateUniqueSlug(title, id);
  }

  // relation handling (Prisma format)
  if (categoryId) {
    updateData.category = {
      connect: { id: categoryId },
    };
  }

  return prisma.project.update({
    where: { id },
    data: updateData,
    include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
  });
};;

// DELETE
const deleteProject = async (id: string) => {
  return prisma.project.delete({
    where: { id },
  });
};

export const projectServices = {
  getProjects,
  getProjectById,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
};
