import { resourceRoutes } from "../../utils/resourceRoutes";
import { projectImageControllers } from "./projectImage.controller";

export const projectImageRoutes = resourceRoutes(projectImageControllers, true);
