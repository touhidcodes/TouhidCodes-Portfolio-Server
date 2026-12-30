import { resourceControllers } from "../../utils/resourceRoutes";
import { experienceServices } from "./experience.service";
import { experienceBody } from "./experience.validation";

export const experienceControllers = resourceControllers(experienceServices, experienceBody);
