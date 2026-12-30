import { resourceControllers } from "../../utils/resourceRoutes";
import { academicCategoryServices } from "./academicCategory.service";
import { academicCategoryBody } from "./academicCategory.validation";

export const academicCategoryControllers = resourceControllers(academicCategoryServices, academicCategoryBody);
