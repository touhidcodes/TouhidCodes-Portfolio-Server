import { resourceControllers } from "../../utils/resourceRoutes";
import { academicImageServices } from "./academicImage.service";
import { academicImageBody } from "./academicImage.validation";

export const academicImageControllers = resourceControllers(academicImageServices, academicImageBody);
