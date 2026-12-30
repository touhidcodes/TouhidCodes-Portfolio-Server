import { resourceRoutes } from "../../utils/resourceRoutes";
import { academicControllers } from "./academic.controller";

export const academicRoutes = resourceRoutes(academicControllers);
