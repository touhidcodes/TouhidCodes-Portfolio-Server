import express from "express";
import { experienceRoutes } from "../modules/Experience/experience.routes";
import { academicRoutes } from "../modules/Academic/academic.routes";
import { academicCategoryRoutes } from "../modules/AcademicCategory/academicCategory.routes";
import { portfolioSettingsRoutes } from "../modules/PortfolioSettings/portfolioSettings.routes";
import { projectImageRoutes } from "../modules/ProjectImage/projectImage.routes";
import { blogImageRoutes } from "../modules/BlogImage/blogImage.routes";
import { academicImageRoutes } from "../modules/AcademicImage/academicImage.routes";
import { academicDocumentRoutes } from "../modules/AcademicDocument/academicDocument.routes";
import { experienceBulletPointRoutes } from "../modules/ExperienceBulletPoint/experienceBulletPoint.routes";
import { authRoutes } from "../modules/Auth/auth.routes";
import { skillsRoutes } from "../modules/Skill/skill.routes";
import { skillsCategoryRoutes } from "../modules/SkillCategory/skillCategory.routes";
import { projectRoutes } from "../modules/Project/project.routes";
import { projectCategoryRoutes } from "../modules/ProjectCategory/projectCategory.routes";
import { blogRoutes } from "../modules/Blog/blog.routes";
import { blogCategoryRoutes } from "../modules/BlogCategory/blogCategory.routes";
import { resumeRoutes } from "../modules/Resume/resume.routes";

const router = express.Router();

const moduleRoutes = [
  { path: "/experience", route: experienceRoutes },
  { path: "/academic", route: academicRoutes },
  { path: "/academic-category", route: academicCategoryRoutes },
  { path: "/portfolio-settings", route: portfolioSettingsRoutes },
  { path: "/project-image", route: projectImageRoutes },
  { path: "/blog-image", route: blogImageRoutes },
  { path: "/academic-image", route: academicImageRoutes },
  { path: "/academic-document", route: academicDocumentRoutes },
  { path: "/experience-bullet-point", route: experienceBulletPointRoutes },
  {
    path: "/",
    route: authRoutes,
  },
  {
    path: "/skill",
    route: skillsRoutes,
  },
  {
    path: "/skill-category",
    route: skillsCategoryRoutes,
  },
  {
    path: "/project",
    route: projectRoutes,
  },
  {
    path: "/project-category",
    route: projectCategoryRoutes,
  },
  {
    path: "/blog",
    route: blogRoutes,
  },
  {
    path: "/blog-category",
    route: blogCategoryRoutes,
  },
  {
    path: "/resume",
    route: resumeRoutes,
  },
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
