import { resourceRoutes } from "../../utils/resourceRoutes";
import { academicImageControllers } from "./academicImage.controller";

export const academicImageRoutes = resourceRoutes(academicImageControllers, true);
