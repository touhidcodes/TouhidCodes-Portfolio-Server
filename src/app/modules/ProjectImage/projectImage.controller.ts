import { resourceControllers } from "../../utils/resourceRoutes";
import { projectImageServices } from "./projectImage.service";
import { projectImageBody } from "./projectImage.validation";

export const projectImageControllers = resourceControllers(projectImageServices, projectImageBody);
