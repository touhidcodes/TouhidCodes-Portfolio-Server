import { resourceRoutes } from "../../utils/resourceRoutes";
import { experienceControllers } from "./experience.controller";

export const experienceRoutes = resourceRoutes(experienceControllers);
