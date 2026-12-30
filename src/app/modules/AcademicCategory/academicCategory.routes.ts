import { resourceRoutes } from "../../utils/resourceRoutes";
import { academicCategoryControllers } from "./academicCategory.controller";

export const academicCategoryRoutes = resourceRoutes(academicCategoryControllers);
