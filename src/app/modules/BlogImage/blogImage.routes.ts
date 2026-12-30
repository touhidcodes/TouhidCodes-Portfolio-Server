import { resourceRoutes } from "../../utils/resourceRoutes";
import { blogImageControllers } from "./blogImage.controller";

export const blogImageRoutes = resourceRoutes(blogImageControllers, true);
